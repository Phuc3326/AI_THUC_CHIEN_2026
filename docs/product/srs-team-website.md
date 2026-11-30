# SRS: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** accepted (Q1–Q4 đã được Stakeholder/PM chốt ngày 2026-11-30)  
**Source:** [user-story-team-website.md](../../user-story-team-website.md)  
**Repository:** https://github.com/Phuc3326/AI_THUC_CHIEN_2026  
**GitHub Project:** https://github.com/users/Phuc3326/projects/3 (`@Phuc3326's AI THUC CHIEN`)  
**Methodology:** `open-sdlc-skills` (`/product-define`, `/architect-design`, `/pm-sprint-delivery`, `/team-sprint-cycle`)

---

## 1. Product Definition (`/product-define`)

### 1.1 Problem & Context
- **Target users:** Đối tác kinh doanh, nhà tuyển dụng, và khách hàng tiềm năng muốn đánh giá nhanh năng lực tổng thể của nhóm và hồ sơ chuyên môn từng thành viên.
- **Problem today:** Thông tin nhóm hiện chưa tập trung trên một trang web thống nhất hoặc dễ bị hardcode rời rạc, khiến đối tác/nhà tuyển dụng khó tra cứu nhanh vai trò (`PM`, `BA`, `FE`, `BE`), kỹ năng nổi bật, dự án tiêu biểu và kênh liên hệ hợp tác.
- **Product goal:** Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết của 4 thành viên (`PM`, `BA`, `FE`, `BE`) với dữ liệu lấy động từ Backend API, hiển thị chuyên nghiệp, tải nhanh, tương thích Desktop và Mobile.

### 1.2 Success Metrics
| Metric | Baseline | Target (MVP) | Ghi chú |
| :--- | :--- | :--- | :--- |
| Thời gian tải trang đầu (LCP trên Mobile/Desktop) | unknown — instrument first | < 2.5s | Đo qua Lighthouse / Playwright |
| Tỷ lệ khách xem chi tiết ít nhất 1 thành viên | unknown — instrument first | ≥ 40% phiên truy cập | Gắn event tracking ở Phase 2 |
| Tỷ lệ lỗi hiển thị API không có fallback | unknown — instrument first | 0% (100% có loading/error state) | Kiểm thử qua E2E + Unit test |

### 1.3 Core MVP User Journey
1. Khách truy cập vào trang chủ → thấy Hero/About Section (tên team, slogan, định hướng làm việc, nút CTA).
2. Nhấn CTA (hoặc cuộn xuống) → xem danh sách 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) được tải động từ Backend API.
3. Lọc danh sách theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`).
4. Nhấn vào một thành viên (hoặc nút **Xem chi tiết**) → xem hồ sơ đầy đủ (kinh nghiệm, dự án tiêu biểu, link LinkedIn / GitHub / Email) để liên hệ hợp tác.

---

## 2. Scope & Open Questions (`/product-define` + `/pm-sprint-delivery`)

### 2.1 Decided (đã chốt ngày 2026-11-30)
Các điểm mở trong mục 5 của [user-story-team-website.md](../../user-story-team-website.md) và chi tiết hiển thị đã được chốt bởi `Phuc3326`:

| ID | Câu hỏi | Quyết định chính thức | Người chốt | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Q1** | Form gửi tin nhắn trực tiếp hay chỉ hiển thị link Email/LinkedIn? | Chỉ hiển thị link Email/LinkedIn (Contact Form đưa vào Phase 2 / [#9](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/9)) | `Phuc3326` | ✅ decided |
| **Q2** | Có thêm mục **Dự án tiêu biểu của Team** ở phiên bản tiếp theo không? | Chuyển sang Phase 2 / Next phase ([#9](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/9)) | `Phuc3326` | ✅ decided |
| **Q3** | Trang quản trị (Admin) hay cập nhật qua DB/seed data ở MVP? | Dùng seed data ở MVP; Admin quản trị đưa vào Phase 2 ([#10](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/10)) | `Phuc3326` | ✅ decided |
| **Q4** | Khi bấm **Xem chi tiết** thành viên (AC2), dùng Modal/Drawer hay route riêng? | Hiển thị dạng **Modal / Drawer** trên trang chính ([#6](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/6)) | `Phuc3326` | ✅ decided |

### 2.2 Scope Classification
- **Phase 1 — Make the flow work (MVP / P0):**
  - Contract & Data Schema cho Team và 4 thành viên (`PM`, `BA`, `FE`, `BE`).
  - Backend API phục vụ thông tin team, danh sách thành viên (có lọc theo `role`), và chi tiết thành viên từ seed data / DB (không hardcode trên FE).
  - Frontend Hero/About Section + CTA (AC1).
  - Frontend Team Members Grid (4 thẻ) + Detail View (AC2) + Role Filter `All | PM | BA | FE | BE` (AC3).
  - Trạng thái Loading & Error fallback không vỡ layout (AC4) + Responsive Desktop/Mobile (AC5).
- **Phase 2 — Optimize (P1, sau khi flow MVP chạy thông suốt):**
  - Tinh chỉnh UI/UX animation, SEO meta tags, tối ưu ảnh (`next/image` / WebP), E2E visual polish.
  - Bổ sung theo quyết định Q1/Q2/Q3 nếu được duyệt (Contact Form, Team Featured Projects section).
- **Out of Scope (MVP):**
  - Hệ thống Admin CMS đăng nhập/chỉnh sửa trực tiếp trên web (trừ khi Q3 thay đổi).
  - Multi-team / phân quyền người dùng phức tạp.

---

## 3. Functional Requirements (SRS)

### FR-01: Team Overview / Hero & About Section (AC1)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Hiển thị phần giới thiệu tổng quan của team ở đầu trang.
- **Yêu cầu chi tiết:**
  - Hiển thị Tên team, Slogan, Mô tả ngắn gọn về định hướng làm việc.
  - Hiển thị tối thiểu 1 nút CTA chính (ví dụ: *Khám phá đội ngũ* / *Liên hệ hợp tác*) cuộn mượt (smooth scroll) hoặc điều hướng đến khu vực danh sách thành viên / liên hệ.
- **Acceptance Criteria:**
  - [ ] Tên team, slogan, mô tả định hướng hiển thị rõ ràng từ dữ liệu API/config, không bị cắt chữ trên Desktop và Mobile.
  - [ ] Nhấn nút CTA đưa người dùng đến đúng section thành viên hoặc khu vực liên hệ.

### FR-02: Team Members Grid — 4 Thành viên (AC2)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Hiển thị danh sách 4 thành viên cố định giai đoạn MVP đại diện 4 vai trò `PM`, `BA`, `FE`, `BE`.
- **Yêu cầu chi tiết:**
  - Mỗi thẻ thành viên hiển thị tối thiểu 5 thông tin bắt buộc:
    1. Ảnh đại diện (`avatarUrl` có `alt` text và fallback nếu ảnh lỗi)
    2. Họ tên (`fullName`)
    3. Vai trò (`role`: `PM` | `BA` | `FE` | `BE`)
    4. Giới thiệu ngắn (`shortBio`)
    5. Danh sách kỹ năng nổi bật (`skills` dạng Tags/Badges)
  - Có hành động **Xem chi tiết** (click toàn thẻ hoặc nút CTA trên thẻ).
- **Acceptance Criteria:**
  - [ ] Khi filter = `All`, hiển thị đầy đủ 4 thẻ tương ứng 4 vai trò `PM`, `BA`, `FE`, `BE`.
  - [ ] Mọi thẻ hiển thị đủ 5 trường thông tin bắt buộc; ảnh lỗi vẫn hiển thị avatar fallback không vỡ khung.

### FR-03: Member Detailed Profile View (AC2)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Khi người dùng chọn một thành viên, hiển thị hồ sơ chi tiết của thành viên đó.
- **Yêu cầu chi tiết:**
  - Hiển thị toàn bộ thông tin cơ bản (Ảnh, Họ tên, Vai trò, Bio đầy đủ, Skills).
  - Hiển thị **Kinh nghiệm làm việc** (`experienceSummary` / số năm / điểm nhấn).
  - Hiển thị **Dự án tiêu biểu** (`notableProjects`: tên dự án, vai trò, mô tả ngắn).
  - Hiển thị **Liên hệ / Portfolio** (`links`: LinkedIn, GitHub, Email `mailto:`, Portfolio nếu có), mở tab ngoài an toàn (`rel="noopener noreferrer"`).
  - Dữ liệu chi tiết được tải/xác thực từ `GET /api/v1/members/{id}` (hoặc từ payload chi tiết Backend).
- **Acceptance Criteria:**
  - [ ] Nhấn **Xem chi tiết** trên bất kỳ thẻ nào mở **Modal / Drawer** hiển thị thông tin kinh nghiệm, dự án tiêu biểu và link liên hệ của đúng thành viên đó.
  - [ ] Modal / Drawer có nút đóng hoạt động tốt trên cả bàn phím (`Esc`), click ngoài vùng overlay, và thiết bị cảm ứng.

### FR-04: Role Filter (`All`, `PM`, `BA`, `FE`, `BE`) (AC3)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Cho phép lọc danh sách thành viên theo vai trò.
- **Yêu cầu chi tiết:**
  - Bộ lọc gồm 5 tùy chọn cố định: `All`, `PM`, `BA`, `FE`, `BE`. Mặc định chọn `All`.
  - Hỗ trợ lọc qua query API (`GET /api/v1/members?role=FE`) hoặc lọc tức thì đồng bộ trạng thái UI/URL query (`?role=FE`).
- **Acceptance Criteria:**
  - [ ] Chọn `PM` / `BA` / `FE` / `BE` chỉ hiển thị đúng thành viên thuộc vai trò đó.
  - [ ] Chọn `All` hiển thị lại đủ 4 thành viên.
  - [ ] Trạng thái nút filter đang chọn được đánh dấu rõ ràng (active state + `aria-pressed`).

### FR-05: Dynamic Backend API & Loading / Error States (AC4)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Toàn bộ dữ liệu team và thành viên được quản lý và cung cấp qua Backend API, không hardcode trên Frontend.
- **Yêu cầu chi tiết:**
  - Backend cung cấp API ổn định từ nguồn dữ liệu cấu trúc (DB/SQLite hoặc file seed JSON chuẩn hóa có schema validation).
  - Frontend hiển thị **Loading state** (skeleton cards / spinner) trong lúc chờ API phản hồi.
  - Khi API trả lỗi (4xx/5xx, timeout, mất kết nối), Frontend hiển thị **Error state** thân thiện kèm nút **Thử lại (Retry)**, không crash ứng dụng và không vỡ layout.
- **Acceptance Criteria:**
  - [ ] Dữ liệu hiển thị khớp 100% với response từ Backend API (thay đổi dữ liệu ở Backend phản ánh ngay trên UI sau reload, không sửa code FE).
  - [ ] Khi giả lập độ trễ mạng, UI hiển thị skeleton/loading không giật layout.
  - [ ] Khi giả lập API lỗi 500/offline, UI hiển thị thông báo lỗi thân thiện và nút Retry hoạt động thành công khi API phục hồi.

### FR-06: Responsive Design — Desktop & Mobile (AC5)
- **Priority:** P0 (`phase-1-flow`)
- **Mô tả:** Giao diện tương thích đa thiết bị.
- **Yêu cầu chi tiết:**
  - **Desktop (`≥ 1024px`):** Danh sách thành viên hiển thị dạng lưới 4 cột (hoặc 2 cột tùy kích thước `md`/`lg`).
  - **Tablet (`768px – 1023px`):** Dạng lưới 2 cột.
  - **Mobile (`< 768px`):** Dạng 1 cột, không tràn ngang (`overflow-x`), vùng chạm nút Filter và Xem chi tiết ≥ `44x44px`.
- **Acceptance Criteria:**
  - [ ] Kiểm thử trên viewport Desktop (`1280x800`) và Mobile (`375x812`): không có thanh cuộn ngang, text đọc rõ, các nút filter/detail thao tác dễ dàng.

---

## 4. Non-Functional Requirements (NFR)

| Mã | Nhóm | Yêu cầu cụ thể |
| :--- | :--- | :--- |
| **NFR-01** | Performance | API response p95 < 200ms; trang chủ tải nhanh, tối ưu bundle và kích thước ảnh đại diện. |
| **NFR-02** | Type Safety | Theo `/architect-design`: TypeScript `strict: true` (`tsc --noEmit` pass); mọi payload từ API/DB phải được validate bằng schema (`zod`) ở boundary, cấm `any` hoặc ép kiểu mù (`as`). |
| **NFR-03** | Reliability | API có healthcheck `GET /api/v1/health` trả `200 OK`; FE xử lý graceful degradation khi API lỗi hoặc dữ liệu tùy chọn (như GitHub/LinkedIn) vắng mặt. |
| **NFR-04** | Accessibility | Đạt chuẩn cơ bản: semantic HTML (`main`, `section`, `article`, `button`), `alt` cho avatar, focus ring rõ ràng, điều hướng được bằng bàn phím. |
| **NFR-05** | Deployment & Verification | Có `Dockerfile` / `docker-compose` chạy local dev & staging; mọi thay đổi UI phải có bước `Verify on dev` và E2E screenshot proof (`/qa-e2e-test`). |

---

## 5. Architecture & Data Contract (`/architect-design`)

### 5.1 Sanctioned Stack & Language Choice
| Component | Language / Stack | Lý do chọn | Type Gate in CI |
| :--- | :--- | :--- | :--- |
| **Frontend Web** | TypeScript + Next.js (React) + Tailwind CSS | Chuẩn stack team cho UI web, hỗ trợ SSR/CSR nhanh, responsive grid với Tailwind | `tsc --noEmit` + `eslint` |
| **Backend API** | TypeScript (Node LTS / Express hoặc Fastify) hoặc Go | Dùng TypeScript cho Backend IO-bound nhỏ gọn để chia sẻ schema `zod` trực tiếp với FE (1 ngôn ngữ duy nhất cho MVP nhanh); có thể tách Go + protobuf nếu mở rộng | `tsc --noEmit` + `zod` runtime parse |
| **Data Store (MVP)** | JSON/SQLite seed file (có lớp repository interface) | MVP chỉ có 4 hồ sơ cố định, chưa có Admin CRUD (Q3); tách interface `MemberRepository` để thay bằng PostgreSQL/Admin sau | `zod` schema check khi load seed |
| **Infra / Runtime** | Docker + `docker compose` | Đồng nhất môi trường local dev và kiểm thử | `docker compose build` |

### 5.2 Data Model (`packages/contracts` hoặc `shared/schema.ts`)
```ts
Role = 'PM' | 'BA' | 'FE' | 'BE'

TeamInfo {
  name: string
  slogan: string
  description: string
  ctaLabel: string
  contactEmail?: string
}

NotableProject {
  title: string
  roleInProject: string
  summary: string
  url?: string
}

ContactLinks {
  email: string
  linkedin?: string
  github?: string
  portfolio?: string
}

MemberSummary {
  id: string
  slug: string
  fullName: string
  role: Role
  title: string          // ví dụ: "Product / Project Manager"
  avatarUrl: string
  shortBio: string
  skills: string[]
}

MemberDetail extends MemberSummary {
  experience: string[]   // danh sách kinh nghiệm nổi bật
  notableProjects: NotableProject[]
  links: ContactLinks
}
```

### 5.3 API Contracts
| Endpoint | Query / Params | Response `200` | Error Responses |
| :--- | :--- | :--- | :--- |
| `GET /api/v1/health` | — | `{ "status": "ok" }` | `503` nếu seed/DB lỗi |
| `GET /api/v1/team` | — | `{ "data": TeamInfo }` | `500` `{ "error": { "code", "message" } }` |
| `GET /api/v1/members` | `?role=ALL\|PM\|BA\|FE\|BE` | `{ "data": MemberSummary[], "total": number }` | `400` nếu `role` không hợp lệ; `500` |
| `GET /api/v1/members/:id` | `id` hoặc `slug` | `{ "data": MemberDetail }` | `404` nếu không tìm thấy; `500` |

### 5.4 Test Strategy
- **Contract / Schema Tests:** Kiểm thử `zod` parser với payload hợp lệ và payload thiếu trường/sai enum `role`.
- **Backend Unit & API Integration Tests:** Test `GET /api/v1/team`, `GET /api/v1/members` (không filter và có filter `PM`/`BA`/`FE`/`BE`, case invalid role `400`), `GET /api/v1/members/:id` (`200` và `404`).
- **Frontend Component Tests (Vitest + Testing Library):** Render đủ 4 thẻ, filter theo từng role, mở modal/chi tiết thành viên, giả lập loading skeleton & error state + retry.
- **E2E Verification (`/qa-e2e-test`):** Chạy Playwright trên Desktop (`1280x800`) và Mobile (`375x812`) kiểm tra toàn bộ luồng AC1–AC5 và xuất ảnh chụp màn hình vào `e2e/E2E-REPORT.md`.

---

## 6. Work Breakdown & GitHub Project Sync Plan (`/pm-sprint-delivery`)

### 6.1 Mapping sang các cột/trường của GitHub Project #3
Dựa trên cấu trúc hiện tại của `@Phuc3326's AI THUC CHIEN` (`https://github.com/users/Phuc3326/projects/3`):
- **Status:** `Todo`, `In progress`, `Done` (WIP limit = 5/cột)
- **Fields:** `Title`, `Assignees`, `Status`, `Priority`, `Size`, `Estimate`, `Iteration`, `Start date`, `Target date`
- **Ghi chú đồng bộ:** Toàn bộ 11 hạng mục bên dưới đã được đồng bộ thành **GitHub Issues thật** trong repo `Phuc3326/AI_THUC_CHIEN_2026` và gắn vào Project #3 với đầy đủ `Status`, `Priority`, `Size`, `Estimate`, `Iteration`, `Start date`, `Target date`.

### 6.2 Danh sách Work Items đã đồng bộ lên GitHub (`Phuc3326/AI_THUC_CHIEN_2026` & Project #3)

**Critical Path (Phase 1):** `#2 (Open Questions - Done)` → `#3 (Contract)` → `#4 (Backend API)` → `#6 (Members Grid & Detail)` → `#7 (Loading/Error & Responsive)` → `#8 (QA E2E)`

| Issue | Key | Title (Imperative) | Type / Phase Labels | Priority | Size | Estimate (h) | Owner | Status | Blocked by | Verify on dev |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [#1](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/1) | **EPIC-01** | `Sprint 2026-W49: Team Showcase Website MVP (PM, BA, FE, BE)` | `epic`, `sprint`, `product` | P0 | L | — *(tổng 20h Phase 1)* | PM | Todo | none | Gắn với `#11` |
| [#2](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/2) | **TASK-01** | `[BA/PM] Finalize SRS open questions (Q1-Q4) & seed profile schema` | `documentation`, `product`, `phase-1-flow`, `size:S` | P0 | S | 2 | BA / PM | Done | none | N/A (doc gate — đã chốt Q1-Q4) |
| [#3](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/3) | **TASK-02** | `[Arch] Define shared TypeScript/Zod contracts & seed data for 4 roles` | `enhancement`, `phase-1-flow`, `model:opus`, `size:S` | P0 | S | 2 | BE / FE | Todo | #2 | `tsc --noEmit` + schema tests pass |
| [#4](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/4) | **TASK-03** | `[BE] Implement Team & Members REST API (/team, /members, /members/:id)` | `enhancement`, `phase-1-flow`, `model:opus`, `size:M` | P0 | M | 4 | BE | Todo | #3 | API integration tests pass; `GET /api/v1/members` returns 4 roles |
| [#5](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/5) | **TASK-04** | `[FE] Build Hero/About overview section with CTA (AC1)` | `enhancement`, `phase-1-flow`, `needs-verification`, `model:sonnet`, `size:S` | P0 | S | 2 | FE | Todo | #3 | Mở `/` trên dev: thấy tên team, slogan, mô tả, bấm CTA cuộn xuống list |
| [#6](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/6) | **TASK-05** | `[FE] Build Team Members 4-card grid, detail view & role filter (AC2, AC3)` | `enhancement`, `phase-1-flow`, `needs-verification`, `model:opus`, `size:M` | P0 | M | 5 | FE | Todo | #3, #4 | Lọc `All/PM/BA/FE/BE` đúng; bấm Xem chi tiết hiện đủ kinh nghiệm, dự án, links |
| [#7](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/7) | **TASK-06** | `[FE] Add loading skeletons, API error fallback with retry & responsive layout (AC4, AC5)` | `enhancement`, `phase-1-flow`, `needs-verification`, `model:opus`, `size:M` | P0 | M | 3 | FE | Todo | #5, #6 | Giả lập API chậm/lỗi hiện UI không vỡ; kiểm tra 1280px (4 cột) & 375px (1 cột) |
| [#8](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/8) | **TASK-07** | `[QA] Run E2E verification suite (Desktop + Mobile) & capture E2E-REPORT.md` | `ci`, `phase-1-flow`, `needs-verification`, `model:sonnet`, `size:S` | P0 | S | 2 | QA / FE / BE | Todo | #4, #7 | Playwright pass 100% AC1-AC5 kèm screenshots |
| [#9](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/9) | **TASK-08** | `[Phase 2] Add direct Contact Form & Team Featured Projects section (Q1, Q2)` | `enhancement`, `phase-2-optimize`, `size:M` | P1 | M | 4 | FE / BE | Todo | #7 | Chỉ mở sau khi MVP Phase 1 pass E2E |
| [#10](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/10) | **TASK-09** | `[Phase 2] Add Admin CMS / DB persistence for member management (Q3)` | `enhancement`, `phase-2-optimize`, `size:L` | P2 | L | 8 | BE / FE | Todo | #9 | Chỉ mở khi có nhu cầu tự cập nhật qua UI |
| [#11](https://github.com/Phuc3326/AI_THUC_CHIEN_2026/issues/11) | **REL-01** | `Release verification: next release (opened 2026-11-30)` | `epic`, `release` | P0 | S | — | Release / QA | Todo | none | Batched post-release pass cho `#5`–`#8` |

### 6.3 Lịch trình đề xuất (Timetable — uncalibrated, buffer 1d)
- **Sprint start:** `2026-11-30`
- **Target ship (MVP Phase 1):** `2026-12-04` (P50) / `2026-12-07` (P80)
- **Buffer:** 1 ngày cho batched E2E & deploy verification.
