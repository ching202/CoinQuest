# CoinQuest

CoinQuest is a gamified student budgeting application designed to help users build better financial habits through quests, achievements, XP progression, savings goals, and transaction tracking.

## Final submission materials

The final presentation includes both partners' recorded sections. Start with the [presentation index](docs/presentation/README.md), [combined slides](docs/presentation/CoinQuest-Combined-Slides.pdf), and [full video](docs/presentation/CoinQuest-Full-Presentation.mp4). The video is approximately 19 minutes, 4 seconds; use GitHub's download button if it does not play inline. [Chapters](docs/presentation/CoinQuest-Full-Presentation-Chapters.txt) locate each section.

Bashir's [personal local integration rerun report](docs/bashir/docs/LOCAL_INTEGRATION_RERUN.md) was merged through [PR #15](https://github.com/ching202/CoinQuest/pull/15). Kyle confirmed on December 11 that no replacement Q&A questions had been assigned. The final PDFs contain no attached speaker notes. Repository publication does not itself submit either student's Canvas assignment.

## Final-project testing contribution

Start with the [current project status and remaining work](docs/PROJECT_STATUS.md), [Bashir's testing package](docs/bashir/README.md), and [Kyle's testing walkthrough](docs/kyle/START_HERE.md). The [partner contribution summary](docs/kyle/CONTRIBUTION_SUMMARY.md) links both partners' records. See the [December 9 final audit](docs/reviews/2026-12-09-final-audit.md), [Bashir's personal rerun record](docs/bashir/docs/PERSONAL_RERUN.md), and [recording/submission checklist](docs/FINAL_RECORDING_CHECKLIST.md).

Recorded browser results: **17 passed, 1 failed, 0 blocked** across 18 planned cases, combining the original and follow-up environments. Bashir supplied six original passes; Codex executed eight simulated-service cases and four real local Supabase cases at Kyle's request. See the [local integration results](docs/kyle/LOCAL_INTEGRATION.md), [requirements checklist](docs/REQUIREMENTS_CHECKLIST.md) and [quality assessment](docs/FINAL_QUALITY_ASSESSMENT.md). The 37 component tests, 18 PGlite SQL tests and eight new local API integration tests pass; lint and build pass. These are separate suites, not extra black-box cases.

The quest fixes were accepted by Kyle, approved by Bashir, and merged through [PR #10](https://github.com/ching202/CoinQuest/pull/10). Bashir's documentation and evidence are reviewed in [PR #9](https://github.com/ching202/CoinQuest/pull/9). The correction is now installed and exercised in a disposable local Supabase environment. Hosted installation and verification remain pending; follow [the preflight notes](docs/kyle/CORRECTION_REVIEW.md) before any hosted change. ST-03/ST-04 remain open. The approved combined recording and slides are included in the final presentation materials above; local results retain their documented limitations.

## Run the local database demonstration

With Docker running and the frontend dependencies installed, run `node local-demo/start.mjs` from the repository root, then `node frontend/node_modules/vite/bin/vite.js --config frontend/vite.local.config.mjs`. Open http://127.0.0.1:5181/. See [the complete setup, case commands and limits](local-demo/README.md). The app uses clearly labeled synthetic data and real local database transactions.

## Features

* User Profiles
* XP and Leveling System
* Quest Completion Tracking
* Achievement Badge System
* Savings Goals
* Transaction Tracking
* Financial Analytics Dashboard
* Supabase Backend Integration

## Tech Stack

### Frontend

* React
* Vite
* CSS

### Backend & Database

* Supabase
* PostgreSQL

### Development Tools

* GitHub
* Postman

## Database Tables

* profiles
* quests
* transactions
* savings_goals
* achievements
* user_quests

## Original development milestones

* Created Supabase project
* Designed PostgreSQL relational database schema
* Added profiles, quests, transactions, savings_goals, achievements, and user_quests tables
* Inserted sample data for testing
* Implemented XP and achievement system
* Created React frontend dashboard prototype
* Integrated frontend with Supabase backend
* Tested REST API endpoints using Postman
* Demonstrated data retrieval from all project tables
* Demonstrated data creation through POST requests
* Completed Full-Stack Integration project requirements

## Project Screenshots

Project screenshots are stored in:

frontend/screenshots/

Included screenshots demonstrate:

* React frontend dashboard
* Financial analytics dashboard
* Achievement system
* Savings goals
* Supabase database tables
* Postman API testing
* Data retrieval and data creation

## Project Goal

CoinQuest transforms personal budgeting into a gamified experience where users complete quests, earn XP, unlock achievements, and track savings goals while improving financial habits.
