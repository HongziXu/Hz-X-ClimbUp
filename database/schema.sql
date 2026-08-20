-- ClimbUp PostgreSQL schema
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE user_gender AS ENUM ('male', 'female', 'undisclosed');
CREATE TYPE future_direction AS ENUM ('further_study', 'employment', 'undecided');
CREATE TYPE plan_status AS ENUM ('draft', 'active', 'completed', 'archived');

CREATE TABLE universities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(160) NOT NULL,
  province VARCHAR(80),
  tier VARCHAR(40),
  has_postgraduate_recommendation BOOLEAN DEFAULT FALSE,
  recommendation_requirements JSONB NOT NULL DEFAULT '{}'::jsonb,
  source_url TEXT,
  source_updated_at TIMESTAMPTZ
);

CREATE TABLE majors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(32) UNIQUE,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(120),
  degree_type VARCHAR(60),
  skill_taxonomy JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nickname VARCHAR(80) NOT NULL,
  gender user_gender NOT NULL DEFAULT 'undisclosed',
  university_id UUID REFERENCES universities(id),
  major_id UUID REFERENCES majors(id),
  cohort_year SMALLINT NOT NULL CHECK (cohort_year BETWEEN 2000 AND 2100),
  current_grade SMALLINT NOT NULL CHECK (current_grade BETWEEN 1 AND 4),
  avatar_url TEXT,
  profile_metrics JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_directions (
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  direction future_direction NOT NULL,
  priority SMALLINT NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, direction)
);

CREATE TABLE graduate_programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id),
  major_id UUID REFERENCES majors(id),
  region VARCHAR(80) NOT NULL DEFAULT '中国大陆',
  program_name VARCHAR(240) NOT NULL,
  degree_level VARCHAR(80),
  admission_metrics JSONB NOT NULL DEFAULT '{}'::jsonb,
  research_directions JSONB NOT NULL DEFAULT '[]'::jsonb,
  source_url TEXT,
  source_updated_at TIMESTAMPTZ
);

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(180) NOT NULL,
  industry VARCHAR(120),
  size_label VARCHAR(80),
  website TEXT
);

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id),
  title VARCHAR(180) NOT NULL,
  job_type VARCHAR(80),
  location VARCHAR(120),
  salary_min INTEGER,
  salary_max INTEGER,
  salary_unit VARCHAR(40) DEFAULT 'CNY/month',
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  source_type VARCHAR(80),
  source_url TEXT,
  published_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ
);

CREATE TABLE plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  status plan_status NOT NULL DEFAULT 'draft',
  version INTEGER NOT NULL DEFAULT 1,
  profile_snapshot JSONB NOT NULL,
  ai_summary JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE plan_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  plan_id UUID NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
  grade SMALLINT CHECK (grade BETWEEN 1 AND 4),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  target_date DATE,
  sort_order INTEGER NOT NULL,
  completion_percent SMALLINT NOT NULL DEFAULT 0 CHECK (completion_percent BETWEEN 0 AND 100)
);

CREATE TABLE plan_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES plan_milestones(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  title VARCHAR(240) NOT NULL,
  detail TEXT,
  due_date DATE,
  completed_at TIMESTAMPTZ,
  source VARCHAR(40) NOT NULL DEFAULT 'rule',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX idx_universities_name ON universities USING gin (to_tsvector('simple', name));
CREATE INDEX idx_majors_name ON majors USING gin (to_tsvector('simple', name));
CREATE INDEX idx_jobs_company ON jobs(company_id);
CREATE INDEX idx_jobs_published ON jobs(published_at DESC);
CREATE INDEX idx_plans_user_status ON plans(user_id, status);
CREATE INDEX idx_tasks_user_due ON plan_tasks(user_id, due_date);
