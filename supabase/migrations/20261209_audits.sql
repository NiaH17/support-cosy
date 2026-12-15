-- Install audits (UK team only). Run in the Supabase SQL editor BEFORE deploying the matching code. Safe to re-run.
-- An audit is done on a registered install (matched by account number). Findings that need fixing become
-- rows in fr_audit_findings, each with a due date (counted from dispatch) and, once fixed, a rectified date.

CREATE TABLE IF NOT EXISTS fr_audits (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at     timestamptz NOT NULL DEFAULT now(),
  install_id     uuid REFERENCES fr_installations(id) ON DELETE SET NULL,
  account_number text,
  audit_date     date NOT NULL,
  auditor        text NOT NULL,
  outcome        text NOT NULL CHECK (outcome IN ('pass', 'advisory', 'fail', 'safety_fail')),
  answers        jsonb NOT NULL DEFAULT '{}'::jsonb,   -- { "1": "yes", "2": "no", ... }
  observations   text,
  dispatched_at  timestamptz,                          -- when the report was sent to the installer (deadlines start here)
  created_by     uuid REFERENCES auth.users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS fr_audits_install_idx ON fr_audits (install_id);
CREATE INDEX IF NOT EXISTS fr_audits_account_idx ON fr_audits (account_number);
CREATE INDEX IF NOT EXISTS fr_audits_date_idx ON fr_audits (audit_date DESC);

CREATE TABLE IF NOT EXISTS fr_audit_findings (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  audit_id     uuid NOT NULL REFERENCES fr_audits(id) ON DELETE CASCADE,
  check_no     int  NOT NULL,
  question     text NOT NULL,
  severity     text NOT NULL CHECK (severity IN ('advisory', 'fail', 'safety_fail')),
  mandatory    boolean NOT NULL DEFAULT true,          -- advisories are not mandatory
  notes        text,
  due_at       timestamptz,                            -- dispatch + 2 days (safety fail) / 7 days (fail, advisory target)
  rectified_at timestamptz
);
CREATE INDEX IF NOT EXISTS fr_audit_findings_audit_idx ON fr_audit_findings (audit_id);

ALTER TABLE fr_audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE fr_audit_findings ENABLE ROW LEVEL SECURITY;

-- UK admin and UK support only (public.is_admin() covers both). Partners and no-login installers never see audits.
DROP POLICY IF EXISTS "Staff manage audits" ON fr_audits;
CREATE POLICY "Staff manage audits" ON fr_audits
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
DROP POLICY IF EXISTS "Staff manage audit findings" ON fr_audit_findings;
CREATE POLICY "Staff manage audit findings" ON fr_audit_findings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Support Cosy app access" ON fr_audits;
CREATE POLICY "Support Cosy app access" ON fr_audits AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_app('support_cosy'));
DROP POLICY IF EXISTS "Support Cosy app access" ON fr_audit_findings;
CREATE POLICY "Support Cosy app access" ON fr_audit_findings AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_app('support_cosy'));
