-- New install registration questions (from the FR OTP commissioning document). Run BEFORE deploying the matching code. Safe to re-run.
-- Installs registered with the old form keep form_version 1 and still display with their original questions.
ALTER TABLE fr_installations
  ADD COLUMN IF NOT EXISTS form_version   int NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS customer_name  text,
  ADD COLUMN IF NOT EXISTS kraken_account text,       -- used to match an audit to the install
  ADD COLUMN IF NOT EXISTS secondary_pump boolean;
CREATE INDEX IF NOT EXISTS fr_installations_kraken_idx ON fr_installations (kraken_account) WHERE kraken_account IS NOT NULL;
