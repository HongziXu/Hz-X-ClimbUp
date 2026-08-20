# ClimbUp

> An AI-assisted growth and future-planning platform for university students.

[Live Demo](https://climbup-6sgt.pocketbay.app) · [中文 README](./README.zh-CN.md) · [Data Sources](./DATA_SOURCES.md)

![ClimbUp dashboard](./docs/screenshots/dashboard.png)

## Overview

ClimbUp helps students turn an uncertain university journey into a clear, adaptable plan. A student enters their university, major, year, academic performance, language scores, research, projects, competitions, internships, and future interests. The platform then compares multiple paths and generates an explainable 12-month action plan.

The product is designed around one principle: **your future is not limited to a single path**. Further study, overseas applications, and employment remain comparable until the student's evidence supports a more focused decision.

## Product Experience

- Five-step onboarding covering identity, university, major, academic metrics, experience, and future directions.
- A four-year interactive roadmap from freshman year to graduation.
- Personalized matching scores for domestic postgraduate study, overseas applications, and employment.
- A generated growth report with strengths, risks, route priorities, and a 12-month timeline.
- A searchable national higher-education directory covering public and private institutions.
- A QS World University Rankings 2026 top-200 directory and verified programme requirement cards.
- Official employer career links, state-owned enterprise recruitment sources, and clearly labelled third-party job platforms.
- Action lists, progress tracking, responsive navigation, and a mobile layout.
- Local profile persistence and downloadable planning reports.

## Data Coverage

### China Higher-Education Directory

The bundled Ministry of Education dataset contains **3,196 institutions** as of 17 June 2026:

- 2,952 ordinary higher-education institutions.
- 244 adult higher-education institutions.
- 1,412 undergraduate institutions within the ordinary higher-education list.
- Institution name, Ministry code, province, city, supervising authority, level, ownership, remarks, and institution type.

The interface supports searches and filters by province, level, and public/private ownership.

### International Study

- Complete searchable directory of the **QS World University Rankings 2026 top 200**.
- Thirteen manually verified computer-science-related programme cards in the initial release.
- Direct programme or admissions links for MIT, Stanford, Oxford, Cambridge, Imperial, ETH Zurich, EPFL, NUS, NTU, HKU, HKUST, UCL, and Carnegie Mellon.
- Programme requirements are presented as time-sensitive information and should always be rechecked on the official university website.

### Recruitment

Official career portals are prioritised for Tencent, ByteDance, Huawei, Alibaba, Baidu, Xiaomi, Meituan, and China's State-owned Assets Supervision and Administration Commission. BOSS Zhipin, Shixiseng, and Liepin are shown separately as third-party aggregators.

## Personalization Engine

The current MVP uses a transparent local matching engine instead of sending every interaction to an LLM. It calculates route scores from:

- GPA and GPA scale.
- Major ranking percentile.
- CET-4/CET-6, IELTS, and TOEFL scores.
- Research and competition experience.
- Projects and internships.
- Selected future directions.

The engine produces strengths, risks, ranked route recommendations, and four quarterly milestones. Its structure is ready to become the deterministic layer around a future Career Planning Agent.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, JavaScript |
| Interface | Custom responsive CSS, Tabler Icons, Framer Motion |
| Backend skeleton | FastAPI, Python |
| Data model | PostgreSQL schema and catalog migration |
| Persistence | Browser `localStorage` for the current prototype |
| Hosting | PocketBay static deployment |

## Project Structure

```text
ClimbUp/
├── public/
│   ├── assets/                 # Brand and avatar assets
│   └── data/                   # MOE and QS catalog JSON files
├── src/
│   ├── components/             # Dashboard and planning views
│   ├── catalogData.js          # Verified programme and recruitment sources
│   ├── planningEngine.js       # Explainable profile matching
│   └── styles*.css             # Design system and responsive styles
├── database/
│   ├── schema.sql              # Core PostgreSQL schema
│   └── 002_verified_catalogs.sql
├── server/                     # FastAPI integration skeleton
├── tests/                      # Static-hosting compatibility tests
└── docs/screenshots/           # Product screenshots
```

## Local Development

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/HongziXu/Hz-X-ClimbUp.git
cd Hz-X-ClimbUp
npm install
npm run dev
```

Create a production build and run the hosting compatibility tests:

```bash
npm run build
npm run test:sites
```

Optional FastAPI skeleton:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r server/requirements.txt
uvicorn server.main:app --reload --port 8000
```

## Current Status

The repository is an interactive MVP with realistic local data flows. The production build passes all hosting tests, the main flows have been browser-tested at desktop and mobile sizes, and the automated WCAG A/AA audit reports no violations.

The product is not yet a production admissions or recruitment decision system. Official requirements, deadlines, and vacancies change frequently and require scheduled synchronization, provenance tracking, and human review.

## Roadmap

- Add authentication and server-side user profiles.
- Connect the React client to the FastAPI service and PostgreSQL.
- Build scheduled MOE, university, programme, and employer source synchronization.
- Expand verified programme-level coverage across the QS top 200.
- Add academic transcript import and richer evidence-based matching.
- Integrate a switchable planning agent with structured output and cost controls.
- Add administrator review, source freshness, correction, and audit workflows.
- Add tests for matching logic, accessibility, and end-to-end user journeys.

## Disclaimer

ClimbUp is a planning and information prototype. It does not guarantee admission, recommendation eligibility, employment, salary, or visa outcomes. Users should verify all time-sensitive information through the linked official source.
