-- Language the partner wrote the ticket in (fr / en / it).
-- Used to translate UK team replies into the partner's language.
-- message_fr / description_fr hold text in this language (the column names are historical).
ALTER TABLE fr_support_requests
  ADD COLUMN IF NOT EXISTS lang text NOT NULL DEFAULT 'fr' CHECK (lang IN ('fr','en','it'));
