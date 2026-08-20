-- Data-source and catalog extensions for verified university, ranking,
-- postgraduate programme, and recruitment information.

ALTER TABLE universities
  ADD COLUMN IF NOT EXISTS moe_school_code VARCHAR(32),
  ADD COLUMN IF NOT EXISTS city VARCHAR(120),
  ADD COLUMN IF NOT EXISTS ownership VARCHAR(40),
  ADD COLUMN IF NOT EXISTS institution_kind VARCHAR(80),
  ADD COLUMN IF NOT EXISTS school_level VARCHAR(40),
  ADD COLUMN IF NOT EXISTS data_source VARCHAR(120),
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ;

CREATE UNIQUE INDEX IF NOT EXISTS idx_universities_moe_code
  ON universities(moe_school_code)
  WHERE moe_school_code IS NOT NULL;

CREATE TABLE IF NOT EXISTS data_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(180) NOT NULL,
  source_type VARCHAR(60) NOT NULL,
  authority VARCHAR(180),
  base_url TEXT NOT NULL,
  coverage JSONB NOT NULL DEFAULT '{}'::jsonb,
  refresh_policy VARCHAR(80),
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS university_rankings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ranking_name VARCHAR(180) NOT NULL,
  ranking_year SMALLINT NOT NULL,
  rank_label VARCHAR(40) NOT NULL,
  university_name VARCHAR(240) NOT NULL,
  country VARCHAR(120),
  region VARCHAR(80),
  overall_score NUMERIC(6,2),
  source_url TEXT NOT NULL,
  verified_at TIMESTAMPTZ,
  UNIQUE (ranking_name, ranking_year, university_name)
);

CREATE TABLE IF NOT EXISTS programme_requirements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  institution_name VARCHAR(240) NOT NULL,
  programme_name VARCHAR(280) NOT NULL,
  region VARCHAR(100),
  degree_type VARCHAR(100),
  academic_requirement TEXT,
  language_requirement TEXT,
  application_notes TEXT,
  official_url TEXT NOT NULL,
  intake_label VARCHAR(80),
  last_verified_at TIMESTAMPTZ,
  UNIQUE (institution_name, programme_name, intake_label)
);

CREATE INDEX IF NOT EXISTS idx_rankings_year_rank
  ON university_rankings(ranking_year, rank_label);
CREATE INDEX IF NOT EXISTS idx_programmes_institution
  ON programme_requirements(institution_name);
