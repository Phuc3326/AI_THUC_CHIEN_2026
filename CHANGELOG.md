# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-11-30

### Added
- Added `@team-showcase/contracts` with strict TypeScript + Zod schemas (`Role`, `TeamInfo`, `MemberSummary`, `MemberDetail`) and validated seed dataset for the 4 roles (`PM`, `BA`, `FE`, `BE`) (#3).
- Implemented Express 5 REST API (`GET /api/v1/health`, `/team`, `/members`, `/members/:id`) backed by `SeedTeamRepository` and Supertest integration suite (#4).
- Scaffolded Next.js + Tailwind CSS frontend (`apps/web`) with typed Zod API client and Hero/About overview section with CTA (#5).
- Implemented 4-role Team Members grid, role filter (`All | PM | BA | FE | BE`), avatar fallback, and accessible Member Detail Modal (#6).
- Added `HeroSkeleton`, `MemberGridSkeleton`, `ErrorStateBanner`, and full retry recovery tests for Hero, Members grid, and Detail modal (#7).
- Added Playwright E2E suite covering AC1-AC5 on Desktop (`1280x800`) and Mobile (`375x812`), Dockerfiles, `docker-compose.yml`, and `e2e/E2E-REPORT.md` (#8).
