-- ============================================================
--  Gauss Real Estate Platform — PostgreSQL Schema
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users (agents / admins)
CREATE TABLE IF NOT EXISTS users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  role        TEXT NOT NULL DEFAULT 'agent' CHECK (role IN ('admin','agent')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Properties
CREATE TABLE IF NOT EXISTS properties (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  description   TEXT,
  address       TEXT NOT NULL,
  city          TEXT NOT NULL,
  state         TEXT NOT NULL,
  price         NUMERIC(14,2) NOT NULL,
  bedrooms      INT NOT NULL DEFAULT 0,
  bathrooms     NUMERIC(4,1) NOT NULL DEFAULT 0,
  area_sqft     INT NOT NULL DEFAULT 0,
  thumbnail_url TEXT,
  agent_name    TEXT,
  agent_email   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Virtual Tours (one per property)
CREATE TABLE IF NOT EXISTS virtual_tours (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL UNIQUE REFERENCES properties(id) ON DELETE CASCADE,
  splat_url   TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('processing','ready','error')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tour Sessions (analytics)
CREATE TABLE IF NOT EXISTS tour_sessions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tour_id       UUID REFERENCES virtual_tours(id) ON DELETE CASCADE,
  property_id   UUID REFERENCES properties(id) ON DELETE CASCADE,
  duration_secs INT,
  user_agent    TEXT,
  started_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_properties_city  ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
CREATE INDEX IF NOT EXISTS idx_tours_property   ON virtual_tours(property_id);
