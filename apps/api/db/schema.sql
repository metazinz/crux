-- Crux schema (Postgres + PostGIS).
-- Loaded automatically by the postgis container on first boot (see docker-compose.yml).
-- The domain model mirrors packages/shared: Gym, Climber, Session, Interest, Vouch.

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ---------------------------------------------------------------------------
-- Gyms — location drives proximity + travel-radius matching.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gym (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name         text NOT NULL,
  city         text,
  country      text,
  location     geography(Point, 4326) NOT NULL,
  disciplines  text[] NOT NULL DEFAULT '{}',
  created_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS gym_location_gix ON gym USING gist (location);

-- ---------------------------------------------------------------------------
-- Climbers — the rich, matchable profile.
-- Grades/availability are stored as jsonb to mirror the shared Zod schemas
-- without exploding into many child tables this early.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS climber (
  id                 uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  display_name       text NOT NULL,
  bio                text,
  avatar_url         text,
  grades             jsonb NOT NULL DEFAULT '[]',
  disciplines        text[] NOT NULL DEFAULT '{}',
  goals              text[] NOT NULL DEFAULT '{}',
  gear               text[] NOT NULL DEFAULT '{}',
  certifications     text[] NOT NULL DEFAULT '{}',
  outdoor_experience text NOT NULL DEFAULT 'none',
  home_gym_id        uuid REFERENCES gym (id) ON DELETE SET NULL,
  gym_ids            uuid[] NOT NULL DEFAULT '{}',
  travel_radius_km   integer NOT NULL DEFAULT 15,
  availability       jsonb NOT NULL DEFAULT '[]',
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- Sessions — a posted climb others can discover and opt into.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS session (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  host_id      uuid NOT NULL REFERENCES climber (id) ON DELETE CASCADE,
  gym_id       uuid NOT NULL REFERENCES gym (id) ON DELETE CASCADE,
  discipline   text NOT NULL,
  starts_at    timestamptz NOT NULL,
  ends_at      timestamptz,
  grade_range  jsonb,
  goal         text,
  looking_for  text NOT NULL DEFAULT 'any',
  party_size   integer NOT NULL DEFAULT 1,
  note         text,
  audience     text NOT NULL,
  status       text NOT NULL DEFAULT 'open',
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS session_gym_idx ON session (gym_id);
CREATE INDEX IF NOT EXISTS session_starts_at_idx ON session (starts_at);
CREATE INDEX IF NOT EXISTS session_status_idx ON session (status);

-- ---------------------------------------------------------------------------
-- Interests — one-tap opt-in to a session.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS interest (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id   uuid NOT NULL REFERENCES session (id) ON DELETE CASCADE,
  climber_id   uuid NOT NULL REFERENCES climber (id) ON DELETE CASCADE,
  status       text NOT NULL DEFAULT 'pending',
  message      text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (session_id, climber_id)
);

-- ---------------------------------------------------------------------------
-- Vouches — the community trust layer left after climbing together.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS vouch (
  id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id   uuid NOT NULL REFERENCES climber (id) ON DELETE CASCADE,
  author_id    uuid NOT NULL REFERENCES climber (id) ON DELETE CASCADE,
  session_id   uuid REFERENCES session (id) ON DELETE SET NULL,
  tags         text[] NOT NULL,
  comment      text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  CHECK (subject_id <> author_id)
);
CREATE INDEX IF NOT EXISTS vouch_subject_idx ON vouch (subject_id);
