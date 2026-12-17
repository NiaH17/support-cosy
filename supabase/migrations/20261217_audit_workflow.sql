-- Audit workflow: 16 fixed checks, evidence photos, acceptance, closure, French translations.
-- Run in the Supabase SQL editor BEFORE deploying the matching code. Safe to re-run.

ALTER TABLE fr_audits
  ADD COLUMN IF NOT EXISTS address         text,
  ADD COLUMN IF NOT EXISTS company         text,
  ADD COLUMN IF NOT EXISTS install_date    date,
  ADD COLUMN IF NOT EXISTS observations_fr text,
  ADD COLUMN IF NOT EXISTS closed_at       timestamptz,
  ADD COLUMN IF NOT EXISTS closure_note    text;

ALTER TABLE fr_audit_findings
  ADD COLUMN IF NOT EXISTS notes_fr      text,
  ADD COLUMN IF NOT EXISTS resolution    text,
  ADD COLUMN IF NOT EXISTS resolution_fr text,
  ADD COLUMN IF NOT EXISTS evidence      jsonb NOT NULL DEFAULT '[]'::jsonb,  -- storage paths in audit-evidence
  ADD COLUMN IF NOT EXISTS rectified_by  text;

-- Private bucket for rectification photos (UK staff only), files under <audit id>/<finding id>/
INSERT INTO storage.buckets (id, name, public) VALUES ('audit-evidence', 'audit-evidence', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "audit-evidence staff insert" ON storage.objects;
CREATE POLICY "audit-evidence staff insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'audit-evidence' AND public.is_admin() AND public.has_app('support_cosy'));
DROP POLICY IF EXISTS "audit-evidence staff read" ON storage.objects;
CREATE POLICY "audit-evidence staff read" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'audit-evidence' AND public.is_admin() AND public.has_app('support_cosy'));
DROP POLICY IF EXISTS "audit-evidence staff delete" ON storage.objects;
CREATE POLICY "audit-evidence staff delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'audit-evidence' AND public.is_admin() AND public.has_app('support_cosy'));
