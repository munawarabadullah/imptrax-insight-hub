-- 1) Pin search_path on is_admin()
ALTER FUNCTION public.is_admin() SET search_path = '';

-- 2) Shared workspace tables: team members only (anyone holding a role in user_roles)
DO $$
DECLARE
  t text;
  p record;
BEGIN
  FOREACH t IN ARRAY ARRAY['tasks','companies','organizations','brands','notifications','work_groups','taxonomy_rules','quick_memos'] LOOP
    FOR p IN SELECT policyname, cmd FROM pg_policies
             WHERE schemaname = 'public' AND tablename = t
               AND (coalesce(qual,'') LIKE '%auth.role() = ''authenticated''%' OR coalesce(with_check,'') LIKE '%auth.role() = ''authenticated''%')
    LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t);
      IF t = 'quick_memos' AND p.cmd IN ('UPDATE','DELETE') THEN
        CONTINUE;
      END IF;
      IF p.cmd = 'SELECT' THEN
        EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING (public.has_permission(''sales'', (select auth.uid())))', 'Team members can view ' || t, t);
      ELSIF p.cmd = 'INSERT' THEN
        EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (public.has_permission(''sales'', (select auth.uid())))', 'Team members can add ' || t, t);
      ELSIF p.cmd = 'UPDATE' THEN
        EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (public.has_permission(''sales'', (select auth.uid()))) WITH CHECK (public.has_permission(''sales'', (select auth.uid())))', 'Team members can edit ' || t, t);
      ELSIF p.cmd = 'DELETE' THEN
        EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING (public.has_permission(''sales'', (select auth.uid())))', 'Team members can delete ' || t, t);
      END IF;
    END LOOP;
  END LOOP;
END $$;

-- quick memos: only the author (or an admin) can change or remove a memo
CREATE POLICY "Authors can edit own quick memos" ON public.quick_memos FOR UPDATE TO authenticated
  USING (public.has_permission('sales', (select auth.uid())) AND (user_email = (select auth.jwt() ->> 'email') OR public.is_admin_safe((select auth.uid()))))
  WITH CHECK (public.has_permission('sales', (select auth.uid())) AND (user_email = (select auth.jwt() ->> 'email') OR public.is_admin_safe((select auth.uid()))));
CREATE POLICY "Authors can delete own quick memos" ON public.quick_memos FOR DELETE TO authenticated
  USING (public.has_permission('sales', (select auth.uid())) AND (user_email = (select auth.jwt() ->> 'email') OR public.is_admin_safe((select auth.uid()))));

-- 3) Remove "everyone can do everything" rules
DROP POLICY IF EXISTS ai_settings_public_all ON public.ai_settings;
DROP POLICY IF EXISTS chat_conversations_public_all ON public.chat_conversations;
DROP POLICY IF EXISTS chat_messages_public_all ON public.chat_messages;
DROP POLICY IF EXISTS messages_insert ON public.chat_messages;
DROP POLICY IF EXISTS kb_articles_public_all ON public.kb_articles;
DROP POLICY IF EXISTS kb_chunks_public_all ON public.kb_chunks;
DROP POLICY IF EXISTS kb_builds_public_all ON public.kb_builds;
DROP POLICY IF EXISTS kb_rankings_public_all ON public.kb_rankings;
DROP POLICY IF EXISTS ssot_entries_public_all ON public.ssot_entries;
DROP POLICY IF EXISTS ssot_sources_public_all ON public.ssot_sources;
DROP POLICY IF EXISTS ai_pairs_public_all ON public.ai_capability_model_pairs;
DROP POLICY IF EXISTS ai_pairs_insert_admin ON public.ai_capability_model_pairs;
DROP POLICY IF EXISTS ai_pairs_update_admin ON public.ai_capability_model_pairs;

-- ai_settings: owner-only rules already exist; add delete own
CREATE POLICY settings_delete_own ON public.ai_settings FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));

-- chats: owner only
CREATE POLICY chats_delete_own ON public.chat_conversations FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));
CREATE POLICY messages_insert_own ON public.chat_messages FOR INSERT TO authenticated
  WITH CHECK (conversation_id IN (SELECT c.id FROM public.chat_conversations c WHERE c.user_id = (select auth.uid())));
CREATE POLICY messages_delete_own ON public.chat_messages FOR DELETE TO authenticated
  USING (conversation_id IN (SELECT c.id FROM public.chat_conversations c WHERE c.user_id = (select auth.uid())));

-- knowledge base
CREATE POLICY kb_delete_own ON public.kb_articles FOR DELETE TO authenticated
  USING (owner_id = (select auth.uid()) OR public.is_admin_safe((select auth.uid())));
CREATE POLICY kb_admin_update ON public.kb_articles FOR UPDATE TO authenticated
  USING (public.is_admin_safe((select auth.uid())))
  WITH CHECK (public.is_admin_safe((select auth.uid())));

CREATE POLICY chunks_insert_via_own_article ON public.kb_chunks FOR INSERT TO authenticated
  WITH CHECK (public.is_admin_safe((select auth.uid())) OR article_id IN (SELECT a.id FROM public.kb_articles a WHERE a.owner_id = (select auth.uid())));
CREATE POLICY chunks_update_via_own_article ON public.kb_chunks FOR UPDATE TO authenticated
  USING (public.is_admin_safe((select auth.uid())) OR article_id IN (SELECT a.id FROM public.kb_articles a WHERE a.owner_id = (select auth.uid())))
  WITH CHECK (public.is_admin_safe((select auth.uid())) OR article_id IN (SELECT a.id FROM public.kb_articles a WHERE a.owner_id = (select auth.uid())));
CREATE POLICY chunks_delete_via_own_article ON public.kb_chunks FOR DELETE TO authenticated
  USING (public.is_admin_safe((select auth.uid())) OR article_id IN (SELECT a.id FROM public.kb_articles a WHERE a.owner_id = (select auth.uid())));

CREATE POLICY kb_builds_own_or_admin ON public.kb_builds FOR ALL TO authenticated
  USING (created_by = (select auth.uid()) OR public.is_admin_safe((select auth.uid())))
  WITH CHECK (created_by = (select auth.uid()) OR public.is_admin_safe((select auth.uid())));

CREATE POLICY kb_rankings_team_read ON public.kb_rankings FOR SELECT TO authenticated
  USING (public.has_permission('sales', (select auth.uid())));
CREATE POLICY kb_rankings_insert_own ON public.kb_rankings FOR INSERT TO authenticated
  WITH CHECK (public.has_permission('sales', (select auth.uid())) AND created_by = (select auth.uid()));
CREATE POLICY kb_rankings_update_own ON public.kb_rankings FOR UPDATE TO authenticated
  USING (created_by = (select auth.uid()) OR public.is_admin_safe((select auth.uid())))
  WITH CHECK (created_by = (select auth.uid()) OR public.is_admin_safe((select auth.uid())));
CREATE POLICY kb_rankings_delete_own ON public.kb_rankings FOR DELETE TO authenticated
  USING (created_by = (select auth.uid()) OR public.is_admin_safe((select auth.uid())));

-- source-of-truth tables: team members only
CREATE POLICY ssot_entries_team ON public.ssot_entries FOR ALL TO authenticated
  USING (public.has_permission('sales', (select auth.uid())))
  WITH CHECK (public.has_permission('sales', (select auth.uid())));
CREATE POLICY ssot_sources_team ON public.ssot_sources FOR ALL TO authenticated
  USING (public.has_permission('sales', (select auth.uid())))
  WITH CHECK (public.has_permission('sales', (select auth.uid())));

-- AI model pairs: readable as before, only admins can change
CREATE POLICY ai_pairs_admin_manage ON public.ai_capability_model_pairs FOR ALL TO authenticated
  USING (public.is_admin_safe((select auth.uid())))
  WITH CHECK (public.is_admin_safe((select auth.uid())));

-- 4) Log tables: a signed-in user can only write entries about themselves
DROP POLICY IF EXISTS logs_insert ON public.ai_logs;
CREATE POLICY logs_insert_own ON public.ai_logs FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

DROP POLICY IF EXISTS "System can insert audit logs" ON public.security_audit_log;
CREATE POLICY "Users can insert own audit logs" ON public.security_audit_log FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

DROP POLICY IF EXISTS "System can insert change logs" ON public.lead_change_log;
CREATE POLICY "Lead managers can insert own change logs" ON public.lead_change_log FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()) AND public.has_permission('Director', (select auth.uid())));

-- 5) Knowledge base files: team members upload, only the uploader or an admin can replace/delete
DROP POLICY IF EXISTS kb_storage_public_insert ON storage.objects;
DROP POLICY IF EXISTS kb_storage_public_update ON storage.objects;
DROP POLICY IF EXISTS kb_storage_public_delete ON storage.objects;

CREATE POLICY kb_storage_team_insert ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'knowledgebase' AND owner_id = (select auth.uid()::text) AND public.has_permission('sales', (select auth.uid())));
CREATE POLICY kb_storage_owner_update ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'knowledgebase' AND (owner_id = (select auth.uid()::text) OR public.is_admin_safe((select auth.uid()))))
  WITH CHECK (bucket_id = 'knowledgebase' AND (owner_id = (select auth.uid()::text) OR public.is_admin_safe((select auth.uid()))));
CREATE POLICY kb_storage_owner_delete ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'knowledgebase' AND (owner_id = (select auth.uid()::text) OR public.is_admin_safe((select auth.uid()))));