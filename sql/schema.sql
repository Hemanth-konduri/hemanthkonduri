-- Neon Serverless Postgres Schema for Hemanth Portfolio

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  topic TEXT,
  message TEXT NOT NULL,
  dpdp_consent BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_email
  ON contact_messages (email);

CREATE TABLE IF NOT EXISTS data_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_id TEXT NOT NULL UNIQUE,
  request_type TEXT NOT NULL,
  request_label TEXT NOT NULL,
  email TEXT NOT NULL,
  details TEXT NOT NULL,
  confirmed BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_data_requests_email
  ON data_requests (email);
