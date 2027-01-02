-- Messages sent through the contact form (written by the .NET contact service).
CREATE TABLE messages (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL CHECK (char_length(name) <= 100),
  email      TEXT NOT NULL CHECK (char_length(email) <= 200),
  body       TEXT NOT NULL CHECK (char_length(body) <= 5000),
  is_read    BOOLEAN NOT NULL DEFAULT false,   -- the admin page (step 5) will use this
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- The admin inbox lists newest first.
CREATE INDEX messages_created_at_idx ON messages (created_at DESC);