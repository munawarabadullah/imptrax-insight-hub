
-- Fix has_permission to be case-insensitive
CREATE OR REPLACE FUNCTION public.has_permission(required_role text, user_uuid uuid DEFAULT auth.uid())
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  user_role TEXT;
  role_hierarchy INTEGER;
BEGIN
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
$$;

-- Fix is_admin_safe to be case-insensitive
CREATE OR REPLACE FUNCTION public.is_admin_safe(user_uuid uuid DEFAULT auth.uid())
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.user_roles 
    WHERE user_id = user_uuid 
      AND lower(role) = 'admin'
  );
END;
$$;

-- Ensure admins can view lead_change_log
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'lead_change_log'
      AND policyname = 'Admins can view lead history'
  ) THEN
    EXECUTE 'CREATE POLICY "Admins can view lead history" ON public.lead_change_log FOR SELECT USING (is_admin_safe(auth.uid()))';
  END IF;
END$$;
