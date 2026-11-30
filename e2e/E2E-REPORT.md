# E2E Verification Report — Team Showcase Website (AC1–AC5)

- **Date:** 2026-11-30
- **Environment:** Local full-stack production build (`@team-showcase/api` on `http://localhost:4000` + `@team-showcase/web` on `http://localhost:3000`)
- **Command:** `npm run test:e2e` (`playwright test`)
- **Result:** **3/3 flows PASSED** (7.6s total)

## Flow Results & Screenshot Proof

### 1. Desktop Happy Path (AC1, AC2, AC3 — `1280x800`)
- **Result:** ✅ PASSED
- **Verified:**
  - Hero / About section renders `QuadCore Studio`, slogan, working principles, and CTA (`Khám phá đội ngũ`).
  - Clicking CTA scrolls to `#team-members` displaying all 4 role cards (`PM`, `BA`, `FE`, `BE`) fetched from `GET /api/v1/members`.
  - Filtering by `FE` activates `aria-pressed="true"` and shows only `Lê Hoàng Nam` (`FE`). Resetting to `All` restores all 4 cards.
  - Clicking **Xem chi tiết** on `BE` fetches `GET /api/v1/members/be-huu-phuc` and opens the detail modal with experience, notable projects, and external links (`rel="noopener noreferrer"`). Pressing `Esc` closes the modal.
- **Screenshots:**
  - `e2e/screenshots/20261130-run1/desktop-happy-path/01-hero-landing.png`
  - `e2e/screenshots/20261130-run1/desktop-happy-path/02-members-grid-all.png`
  - `e2e/screenshots/20261130-run1/desktop-happy-path/03-role-filter-fe.png`
  - `e2e/screenshots/20261130-run1/desktop-happy-path/04-member-detail-modal.png`

### 2. API Resilience & Retry Recovery (AC4 — `1280x800`)
- **Result:** ✅ PASSED
- **Verified:**
  - Intercepting `GET /api/v1/members` with HTTP `500` displays the friendly `members-error` banner (`Simulated API 500 failure`) and **Thử lại** button without breaking page layout.
  - Restoring API availability and clicking **Thử lại** re-fetches and renders all 4 role cards.
- **Screenshots:**
  - `e2e/screenshots/20261130-run1/api-resilience/05-api-error-fallback.png`
  - `e2e/screenshots/20261130-run1/api-resilience/06-api-retry-recovered.png`

### 3. Mobile Responsive Layout (AC5 — `375x812`)
- **Result:** ✅ PASSED
- **Verified:**
  - Renders single-column layout (`grid-cols-1`) with zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Interactive filter/detail buttons satisfy `>= 44px` touch target height.
- **Screenshots:**
  - `e2e/screenshots/20261130-run1/mobile-responsive/07-mobile-375px.png`
