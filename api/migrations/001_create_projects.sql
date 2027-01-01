-- One row per portfolio project.
CREATE TABLE projects (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,          -- used in the URL: /projects/staff-builder
  name        TEXT NOT NULL,
  tagline     TEXT NOT NULL,                 -- one line for the card
  summary     TEXT NOT NULL,                 -- a paragraph for the detail page
  kind        TEXT NOT NULL,                 -- "Client project", "Personal project", ...
  status      TEXT NOT NULL DEFAULT 'building'
              CHECK (status IN ('live', 'demo', 'building')),
  stack       TEXT[] NOT NULL DEFAULT '{}',  -- e.g. {React,Express,PostgreSQL}
  repo_url    TEXT,
  demo_url    TEXT,                          -- the real running app (added after launch)
  preview_url TEXT,                          -- the artifact mock-up fallback
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- The key features shown on each project's own page.
CREATE TABLE project_features (
  id          SERIAL PRIMARY KEY,
  project_id  INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order  INT NOT NULL DEFAULT 0
);

-- Every detail page looks features up by project, so index that column.
CREATE INDEX project_features_project_id_idx ON project_features(project_id);