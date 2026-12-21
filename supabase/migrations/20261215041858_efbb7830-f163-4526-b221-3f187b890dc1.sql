DROP POLICY IF EXISTS "kb_storage_public_select" ON storage.objects;
CREATE POLICY "kb_storage_owner_select"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'knowledgebase'
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR public.is_admin_safe((SELECT auth.uid()))
  )
);