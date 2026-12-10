# CoinQuest

CoinQuest is a gamified student budgeting application designed to help users build better financial habits through quests, achievements, XP progression, savings goals, and transaction tracking.

## Final-project testing contribution

Start with the [current project status and remaining work](docs/PROJECT_STATUS.md), [Bashir's testing package](docs/bashir/README.md), and [Kyle's testing walkthrough](docs/kyle/START_HERE.md). The [partner contribution summary](docs/kyle/CONTRIBUTION_SUMMARY.md) links both partners' records. See the [December 9 final audit](docs/reviews/2026-12-09-final-audit.md), [Bashir's personal rerun record](docs/bashir/docs/PERSONAL_RERUN.md), and [recording/submission checklist](docs/FINAL_RECORDING_CHECKLIST.md).

Recorded browser results: **13 passed, 1 failed, 4 blocked** across 18 planned cases. Bashir supplied six passes; Codex executed eight additional cases at Kyle's request. See the [requirements checklist](docs/REQUIREMENTS_CHECKLIST.md), [follow-up evidence](docs/kyle/BROWSER_FOLLOWUP.md) and [draft quality assessment](docs/FINAL_QUALITY_ASSESSMENT.md). The corrected component suite has 37 passing cases and the local SQL suite has 18; lint and build pass. Browser fixtures use a simulated read-only service, and SQL checks use local PGlite.

The quest fixes were accepted by Kyle, approved by Bashir, and merged through [PR #10](https://github.com/ching202/CoinQuest/pull/10). Bashir's documentation and evidence are reviewed in [PR #9](https://github.com/ching202/CoinQuest/pull/9). Live quest completion requires the SQL migration; installation and live verification remain unverified. Read [the correction and preflight notes](docs/kyle/CORRECTION_REVIEW.md) before using the corrected frontend against Supabase. ST-03/ST-04 remain open; the shared presentation and demonstration remain to prepare.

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
