-- Messages sent through the website contact form. Written only by the server
-- (service role); never readable from the browser.
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text,
  email text NOT NULL,
  topic text NOT NULL,
  page_url text,
  message text NOT NULL,
  notified_at timestamptz,
  notify_error text
);

CREATE INDEX IF NOT EXISTS contact_messages_created_idx ON contact_messages (created_at DESC);
CREATE INDEX IF NOT EXISTS contact_messages_email_idx ON contact_messages (email, created_at DESC);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY service_role_contact_messages ON contact_messages FOR ALL TO service_role USING (true) WITH CHECK (true);
