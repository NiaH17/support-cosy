-- Company access codes: installers without a login must enter their company's code to register an install.
-- Run in the Supabase SQL editor BEFORE deploying the matching code. Safe to re-run.

ALTER TABLE fr_companies ADD COLUMN IF NOT EXISTS access_code text;

-- Give every existing company a code like 1A2B3-C4D5E (admins see and can renew it in Admin > Users)
UPDATE fr_companies
SET access_code = upper(substr(md5(random()::text || clock_timestamp()::text || id::text), 1, 5) || '-' ||
                        substr(md5(random()::text || clock_timestamp()::text || name), 1, 5))
WHERE access_code IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS fr_companies_access_code_idx ON fr_companies (access_code);

SELECT name, access_code FROM fr_companies ORDER BY name;
