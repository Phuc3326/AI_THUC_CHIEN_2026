# QuadCore Studio — Team Showcase Website (`AI_THUC_CHIEN_2026`)

Website giới thiệu thông tin tổng quan của team và hồ sơ chuyên môn chi tiết 4 vai trò cốt lõi (**PM**, **BA**, **FE**, **BE**), được xây dựng và quản lý theo quy trình `open-sdlc-skills`.

- **Repository:** https://github.com/Phuc3326/AI_THUC_CHIEN_2026
- **GitHub Project:** https://github.com/users/Phuc3326/projects/3/views/1

## Tech Stack

- **Shared Contracts (`packages/contracts`):** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Zod schemas & validated seed data for `PM`, `BA`, `FE`, `BE`.
- **Backend API (`apps/api`):** Node.js 24 LTS + Express 5 + Zod boundary validation (`GET /api/v1/health`, `/team`, `/members`, `/members/:id`).
- **Frontend Web (`apps/web`):** Next.js 15 (App Router) + React 19 + Tailwind CSS v4 + Lucide icons.
- **Testing & QA:** Vitest (unit, contract, Supertest API integration, React Testing Library) + Playwright E2E (`e2e/`).
- **Containerization & CI:** Dockerfiles for API/Web, `docker-compose.yml`, and GitHub Actions CI (`.github/workflows/ci.yml`).

## SDLC Artifacts

- **User Story:** [user-story-team-website.md](user-story-team-website.md)
- **SRS / PRD (`/product-define`):** [docs/product/srs-team-website.md](docs/product/srs-team-website.md)
- **Architecture Design (`/architect-design`):** [docs/architecture/team-showcase.md](docs/architecture/team-showcase.md)
- **E2E Verification Report (`/qa-e2e-test`):** [e2e/E2E-REPORT.md](e2e/E2E-REPORT.md)
- **Doc Mapping (`/writer-docs`):** [docs/DOCMAP.md](docs/DOCMAP.md)

## Quick Start (Local)

```bash
npm ci
npm run check      # typecheck + unit/integration/component tests + build
npm run dev        # starts API on :4000 and Web on :3000
```

Run E2E verification (builds/uses production start on `:4000` and `:3000`):

```bash
npm run build
npm run test:e2e
```

## Run with Docker Compose

```bash
docker compose up --build
```

- Frontend Web: `http://localhost:3000`
- Backend API: `http://localhost:4000/api/v1/health`

## API Endpoints

| Endpoint | Description |
| :--- | :--- |
| `GET /api/v1/health` | Service health check (`200 OK` / `503`) |
| `GET /api/v1/team` | Team overview, slogan, working principles, highlights, CTA |
| `GET /api/v1/members?role=ALL\|PM\|BA\|FE\|BE` | Member summary list with optional role filter (`400` on invalid role) |
| `GET /api/v1/members/:id` | Full member detail by `id` or `slug` (`404` if not found) |
