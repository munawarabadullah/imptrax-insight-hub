-- 1) Contact submissions: no direct anonymous/public inserts; single-use captcha proof
DROP POLICY IF EXISTS "anon_can_submit_forms_with_captcha" ON public.contact_submissions;
ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS captcha_nonce text;
CREATE UNIQUE INDEX IF NOT EXISTS contact_submissions_captcha_nonce_key
  ON public.contact_submissions (captcha_nonce) WHERE captcha_nonce IS NOT NULL;

-- 2) Audit log: only system (definer) functions write entries
DROP POLICY IF EXISTS "Users can insert own audit logs" ON public.security_audit_log;
REVOKE INSERT, UPDATE, DELETE ON public.security_audit_log FROM anon, authenticated;

-- 3) Role lookups: callers may only ask about themselves unless they are admins or trusted server code
CREATE OR REPLACE FUNCTION public.get_user_role_safe(user_uuid uuid DEFAULT auth.uid())
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    user_role TEXT;
BEGIN
    IF user_uuid IS DISTINCT FROM auth.uid()
       AND coalesce(auth.role(), '') NOT IN ('', 'service_role')
       AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND lower(role) = 'admin') THEN
        RETURN NULL;
    END IF;

    SELECT role INTO user_role
    FROM public.user_roles
    WHERE user_id = user_uuid
    LIMIT 1;

    RETURN user_role;
END;
$function$;

CREATE OR REPLACE FUNCTION public.is_admin_safe(user_uuid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF user_uuid IS DISTINCT FROM auth.uid()
     AND coalesce(auth.role(), '') NOT IN ('', 'service_role')
     AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND lower(role) = 'admin') THEN
    RETURN FALSE;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = user_uuid
      AND lower(role) = 'admin'
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.has_permission(required_role text, user_uuid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  user_role TEXT;
  role_hierarchy INTEGER;
BEGIN
  IF user_uuid IS DISTINCT FROM auth.uid()
     AND coalesce(auth.role(), '') NOT IN ('', 'service_role')
     AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND lower(role) = 'admin') THEN
    RETURN FALSE;
  END IF;

  SELECT role INTO user_role FROM public.user_roles WHERE user_id = user_uuid;

  IF user_role IS NULL THEN
    RETURN FALSE;
  END IF;

  role_hierarchy := CASE lower(user_role)
    WHEN 'admin' THEN 5
    WHEN 'executive' THEN 4
    WHEN 'director' THEN 3
    WHEN 'manager' THEN 2
    WHEN 'sales' THEN 1
    ELSE 0
  END;

  RETURN role_hierarchy >= CASE lower(required_role)
    WHEN 'admin' THEN 5
    WHEN 'executive' THEN 4
    WHEN 'director' THEN 3
    WHEN 'manager' THEN 2
    WHEN 'sales' THEN 1
    ELSE 0
  END;
END;
$function$;

CREATE OR REPLACE FUNCTION public.is_sysadmin(_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT CASE
    WHEN _user_id IS NOT DISTINCT FROM auth.uid()
      OR coalesce(auth.role(), '') IN ('', 'service_role')
      OR COALESCE((SELECT u.is_sysadmin FROM public.users u WHERE u.auth_user_id = auth.uid()), false)
    THEN COALESCE((SELECT u.is_sysadmin FROM public.users u WHERE u.auth_user_id = _user_id), false)
    ELSE false
  END;
$function$;

-- 4) Lead history: only Director+ staff (or trusted server code) may add entries
CREATE OR REPLACE FUNCTION public.log_lead_change(p_lead_id uuid, p_operation_type character varying, p_field_name character varying DEFAULT NULL::character varying, p_old_value text DEFAULT NULL::text, p_new_value text DEFAULT NULL::text, p_session_id character varying DEFAULT NULL::character varying)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    log_id UUID;
    current_user_email VARCHAR(255);
BEGIN
    IF coalesce(auth.role(), '') NOT IN ('', 'service_role')
       AND NOT public.has_permission('Director', auth.uid()) THEN
        RAISE EXCEPTION 'Not allowed to record lead changes' USING ERRCODE = '42501';
    END IF;

    SELECT email INTO current_user_email
    FROM auth.users
    WHERE id = auth.uid();

    INSERT INTO public.lead_change_log (
        lead_id, user_id, user_email, operation_type,
        field_name, old_value, new_value, session_id
    ) VALUES (
        p_lead_id, auth.uid(), current_user_email, p_operation_type,
        p_field_name, p_old_value, p_new_value, p_session_id
    ) RETURNING id INTO log_id;

    RETURN log_id;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.log_lead_change(uuid, character varying, character varying, text, text, character varying) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.log_lead_change(uuid, character varying, character varying, text, text, character varying) TO authenticated, service_role;