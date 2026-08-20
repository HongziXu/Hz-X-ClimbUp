# ClimbUp Data Sources

ClimbUp separates authoritative sources, institution/company websites, and third-party aggregators so users can understand where each claim comes from.

## China higher education

- Ministry of Education 2026 national higher-education institution list: `public/data/china-universities-2026.json`
- Coverage date: 2026-06-17
- Coverage: 2,952 ordinary higher-education institutions and 244 adult higher-education institutions, 3,196 in total
- Product use: onboarding search and the data-centre directory

## International universities

- QS World University Rankings 2026: `public/data/qs-top-200-2026.json`
- Coverage: 200 institutions with rank, previous rank, country/territory, region, status, and overall score
- Programme cards use direct institution programme/admissions URLs and must be rechecked before a real application.

## Recruitment

- Official: company careers pages and the State-owned Assets Supervision and Administration Commission recruitment channel
- Aggregators: BOSS Zhipin, Shixiseng, and Liepin
- Product rule: official links are shown first; third-party aggregators are explicitly labelled and are never presented as an employer's official announcement.
