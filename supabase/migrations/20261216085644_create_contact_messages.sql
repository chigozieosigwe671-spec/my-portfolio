/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's name from the contact form
  - `email` (text, not null) - sender's email address for replies
  - `project_type` (text, not null) - the type of project the sender selected
  - `message` (text, not null) - the message body
  - `created_at` (timestamp) - when the message was submitted
2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` so portfolio visitors can submit the form.
- No SELECT grant and no SELECT policy: submitted messages are private and can
  only be read through privileged (service role) access. Visitors can only write.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "visitors_can_submit_messages" ON contact_messages;
CREATE POLICY "visitors_can_submit_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
