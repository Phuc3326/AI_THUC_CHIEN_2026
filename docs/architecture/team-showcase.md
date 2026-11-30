# Design: Team Showcase Website (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted  
**Stack:** TypeScript 5.x (ESM, `strict: true`) + Next.js 15 + React 19 + Tailwind CSS + Express 5 + Zod + Docker  
**Source PRD / SRS:** [srs-team-website.md](../product/srs-team-website.md)

---

## Problem
Đối tác, khách hàng và nhà tuyển dụng cần một trang web tập trung để xem tổng quan định hướng làm việc của team và hồ sơ chuyên môn chi tiết của 4 vai trò cố định (`PM`, `BA`, `FE`, `BE`) với dữ liệu động từ Backend API, hiển thị mượt trên Desktop và Mobile cùng trạng thái loading/error rõ ràng.

---

## Design

```mermaid
flowchart LR
  User["Visitor (Desktop / Mobile)"] --> Web["apps/web (Next.js + React + Tailwind)"]
  Web -->|"HTTP JSON + Zod parse"| API["apps/api (Express 5 REST API)"]
  API -->|"MemberRepository interface"| Seed["packages/contracts (Zod schemas + validated seed data)"]
```

### Components
1. **`packages/contracts` (`@team-showcase/contracts`)**
   - Single source of truth cho toàn bộ domain types, `zod` schemas (`Role`, `TeamInfo`, `MemberSummary`, `MemberDetail`, API responses & error envelopes) và validated seed dataset cho Team + 4 thành viên (`PM`, `BA`, `FE`, `BE`).
2. **`apps/api` (`@team-showcase/api`)**
   - REST API server (`Express 5`) phục vụ `GET /api/v1/health`, `GET /api/v1/team`, `GET /api/v1/members?role=ALL|PM|BA|FE|BE`, và `GET /api/v1/members/:id`.
   - Tách `MemberRepository` interface (hiện thực mặc định bằng `SeedMemberRepository` đọc dữ liệu đã parse qua `zod`), dễ dàng hoán đổi sang PostgreSQL/SQLite ở Phase 2 (`#10`).
3. **`apps/web` (`@team-showcase/web`)**
   - Next.js App Router + Tailwind CSS:
     - Hero/About Overview section + CTA (`#5`, AC1)
     - 4-Card Team Members Grid + Role Filter (`All | PM | BA | FE | BE`) + Accessible Member Detail Modal (`#6`, AC2/AC3, chốt theo Q4)
     - Loading Skeletons, Friendly Error Banner with Retry & Responsive Layout (`#7`, AC4/AC5)
   - API client dùng `zod` schema từ `@team-showcase/contracts` để parse mọi HTTP payload ở boundary (không dùng `as` cast mù).

---

## Language choices

| Component | Language | Why this one | Type gate in CI |
| :--- | :--- | :--- | :--- |
| `packages/contracts` | TypeScript 5.x (ESM) | Chia sẻ trực tiếp `zod` schema & strict types giữa FE và BE không lệch schema | `tsc --noEmit` |
| `apps/api` | TypeScript 5.x (Node 24 LTS, ESM) | Backend IO-bound nhỏ gọn phục vụ REST JSON từ seed/DB, dùng chung contract `zod` | `tsc --noEmit` + `zod` boundary parse |
| `apps/web` | TypeScript 5.x + Next.js + Tailwind CSS | Chuẩn stack frontend của team cho web SSR/CSR responsive | `tsc --noEmit` + `next build` |

---

## Contracts
- **Source of truth:** `packages/contracts/src/schemas.ts`
- **API Endpoints (`/api/v1`):**
  - `GET /api/v1/health` → `{ status: "ok", service: string, timestamp: string }` (`503` nếu repository không sẵn sàng)
  - `GET /api/v1/team` → `{ data: TeamInfo }` (`500` structured error)
  - `GET /api/v1/members?role=ALL|PM|BA|FE|BE` → `{ data: MemberSummary[], total: number }` (`400` `INVALID_ROLE` nếu query sai)
  - `GET /api/v1/members/:id` (`id` hoặc `slug`) → `{ data: MemberDetail }` (`404` `MEMBER_NOT_FOUND` nếu không tồn tại)
- **Boundary enforcement:** Mọi response trả về từ `apps/api` và nhận vào tại `apps/web` đều được parse bằng `zod` schema (`safeParse`/`parse`), cấm `any` hoặc `as SomeType` trên network payload.

---

## Test strategy
1. **Contract & Seed Unit Tests (`packages/contracts`):** Vitest kiểm thử schema validation (valid payload pass; sai `role`, thiếu `fullName`/`email` bị reject) và kiểm tra seed dataset có đủ 4 vai trò `PM`, `BA`, `FE`, `BE`.
2. **Backend API Integration Tests (`apps/api`):** Vitest + Supertest chạy trực tiếp trên Express app với `SeedMemberRepository` thật và fake lỗi để kiểm thử `200`, `400`, `404`, `500`, `503`.
3. **Frontend Component Tests (`apps/web`):** Vitest + React Testing Library + jsdom kiểm thử Hero/CTA (AC1), 4 thẻ + filter + Modal chi tiết (AC2/AC3), Loading skeleton + Error Retry (AC4) với mock API client tại seam `TeamApiClient`.
4. **End-to-End Verification (`e2e/`):** Playwright kiểm thử full stack (Web + API chạy thật) trên Desktop (`1280x800`) và Mobile (`375x812`), xuất ảnh chụp màn hình từng bước và báo cáo `e2e/E2E-REPORT.md`.

---

## Delivery slices
1. `#3` `[Arch]` Contracts & seed data (`packages/contracts`) — *Contract-first slice*
2. `#4` `[BE]` REST API + integration tests (`apps/api`, blocked by `#3`)
3. `#5` `[FE]` Hero/About Overview + CTA (`apps/web`, blocked by `#3`, chạy song song được sau `#3`)
4. `#6` `[FE]` Members 4-card grid, role filter & detail modal (`apps/web`, blocked by `#3, #4`)
5. `#7` `[FE]` Loading skeletons, error fallback + retry & responsive polish (`apps/web`, blocked by `#5, #6`)
6. `#8` `[QA]` Playwright E2E suite & `e2e/E2E-REPORT.md` (blocked by `#4, #7`)

**Critical path:** `#2 (Done) → #3 → #4 → #6 → #7 → #8`

---

## Deviations from the default stack
- **Zod TypeScript shared package thay cho `.proto` + `grpc-gateway`:** Theo §5.1 của [srs-team-website.md](../product/srs-team-website.md), cả FE và BE MVP đều dùng TypeScript cho ứng dụng web IO-bound quy mô nhỏ (4 thành viên, không có gRPC service-to-service). Chia sẻ trực tiếp `zod` schemas trong `@team-showcase/contracts` đảm bảo single source of truth và runtime validation tại mọi boundary mà không tăng chi phí toolchain Go/Protobuf. Nếu Phase 2/3 tách service sang Go, sẽ chuẩn hóa `.proto` + `grpc-gateway` tại boundary mới.

---

## Rejected alternatives
1. **Hardcode JSON trực tiếp trong Next.js frontend:** Bị loại vì vi phạm yêu cầu AC4 (quản lý dữ liệu qua Backend API tách biệt, có trạng thái loading/error/retry thật).
2. **Tách Go gRPC + grpc-gateway ngay ở Phase 1 MVP:** Quá nặng cho phạm vi MVP 1 tuần (4 endpoint read-only, 1 ngôn ngữ TypeScript tối ưu tốc độ giao hàng và chia sẻ `zod` schema).
