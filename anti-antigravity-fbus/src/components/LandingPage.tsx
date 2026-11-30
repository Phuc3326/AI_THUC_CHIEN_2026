"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bus,
  CheckCircle2,
  Code2,
  Cpu,
  Github,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  COORDINATOR_FEATURES,
  STUDENT_FEATURES,
  TEAM_MEMBERS,
  type FbusFeature,
  type TeamMember,
} from "@/data/fbusData";
import { ConcurrencyDemo } from "./ConcurrencyDemo";

type RoleTab = "student" | "coordinator";
type MemberFilter = "ALL" | TeamMember["roleGroup"];

const TIER_META: Record<
  FbusFeature["tier"],
  { label: string; className: string }
> = {
  core: {
    label: "Must-have · Cốt lõi",
    className: "border-slate-900 bg-slate-900 text-white",
  },
  recommended: {
    label: "Đề xuất thực chiến",
    className: "border-orange-200 bg-orange-50 text-orange-700",
  },
  "nice-to-have": {
    label: "Nice-to-have · Mở rộng",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
};

export function LandingPage() {
  const [activeRoleTab, setActiveRoleTab] = useState<RoleTab>("student");
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>("st-1");
  const [memberFilter, setMemberFilter] = useState<MemberFilter>("ALL");
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  const visibleFeatures =
    activeRoleTab === "student" ? STUDENT_FEATURES : COORDINATOR_FEATURES;

  const visibleMembers =
    memberFilter === "ALL"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.roleGroup === memberFilter);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white">
              AA
            </span>
            <span className="font-mono text-sm font-bold tracking-tight text-slate-900">
              anti_antigravity
            </span>
            <span className="hidden rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-700 sm:inline-flex">
              Đề tài 01 · F-BUS
            </span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-2">
            <a
              href="#features"
              className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
            >
              Chức năng
            </a>
            <a
              href="#architecture"
              className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
            >
              Kiến trúc
            </a>
            <a
              href="#team"
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600 sm:text-sm"
            >
              Đội ngũ (5)
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section with Interactive Concurrency Simulator */}
        <section className="dot-grid relative overflow-hidden border-b border-slate-200/80">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  <span className="font-mono text-xs font-semibold text-slate-700">
                    NHÓM 1 · ANTI_ANTIGRAVITY · ĐỀ TÀI 01
                  </span>
                </div>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                  Quản lý đăng ký chỗ{" "}
                  <span className="relative inline-block text-orange-600">
                    F-BUS
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-orange-400/50"
                    />
                  </span>{" "}
                  theo chuyến
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  Giải pháp điều phối chỗ ngồi xe buýt sinh viên chính xác đến từng ghế cuối:
                  chống đặt trùng bằng khóa giao dịch PostgreSQL, tự động đôn hàng chờ FIFO
                  khi có người hủy và điểm danh một chạm tại bến.
                </p>

                {/* Key Annotated Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-mono text-[11px] text-slate-500">Tác nhân</p>
                    <p className="mt-1 text-lg font-bold text-slate-900">2 Vai trò</p>
                    <p className="text-[11px] text-slate-500">SV & Điều phối</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-mono text-[11px] text-slate-500">Phạm vi</p>
                    <p className="mt-1 text-lg font-bold text-slate-900">11 Luồng</p>
                    <p className="text-[11px] text-slate-500">5 gốc + 6 mở rộng</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="font-mono text-[11px] text-slate-500">Cam kết</p>
                    <p className="mt-1 text-lg font-bold text-orange-600">0% Lố chỗ</p>
                    <p className="text-[11px] text-slate-500">ACID Row Lock</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#features"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    <span>Khám phá 11 chức năng</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#team"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
                  >
                    <Users className="h-4 w-4 text-slate-500" />
                    <span>Gặp gỡ đội ngũ</span>
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-6"
              >
                <ConcurrencyDemo />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Interactive Feature Explorer */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                <Layers className="h-3.5 w-3.5" />
                Đặc tả chức năng & Đề xuất mở rộng
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Hai phân hệ vận hành đồng bộ
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Chạm vào từng thẻ chức năng để xem ghi chú kỹ thuật (annotation) triển khai thực
                tế.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setActiveRoleTab("student");
                  setSelectedFeatureId(STUDENT_FEATURES[0]!.id);
                }}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeRoleTab === "student"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Sinh viên ({STUDENT_FEATURES.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveRoleTab("coordinator");
                  setSelectedFeatureId(COORDINATOR_FEATURES[0]!.id);
                }}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeRoleTab === "coordinator"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Điều phối viên ({COORDINATOR_FEATURES.length})
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoleTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleFeatures.map((feat) => {
                const badge = TIER_META[feat.tier];
                const isFocused = selectedFeatureId === feat.id;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => setSelectedFeatureId(feat.id)}
                    className={`group flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition ${
                      isFocused
                        ? "border-orange-500 bg-orange-50/30 ring-1 ring-orange-500"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500">
                          {feat.code}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {feat.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-700">
                        <Code2 className="h-3.5 w-3.5 text-orange-500" />
                        {feat.annotation}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Architecture & Acceptance Highlights */}
        <section
          id="architecture"
          className="border-y border-slate-200/80 bg-slate-50/70 py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Cpu className="h-3.5 w-3.5 text-orange-500" />
                  Kiến trúc kỹ thuật & Nghiệm thu
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                  Tại sao giải pháp này sẵn sàng chạy thật?
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <ShieldCheck className="h-6 w-6 text-orange-500" />
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  ACID Row-Lock cho ghế cuối
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Dùng PostgreSQL transaction với{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    SELECT ... FOR UPDATE
                  </code>{" "}
                  trên bản ghi chuyến xe, đảm bảo hai request đồng thời được xếp hàng tuần tự.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <Bus className="h-6 w-6 text-emerald-600" />
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Hàng chờ FIFO & Tự động đôn
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Thứ tự chờ tính theo{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    created_at
                  </code>{" "}
                  cấp micro-giây. Hủy một ghế xác nhận lập tức thăng hạng người chờ{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    #1
                  </code>{" "}
                  trong cùng transaction.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <Sparkles className="h-6 w-6 text-sky-600" />
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Kiểm thử song song & E2E
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tích hợp test kịch bản{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
                    Promise.all
                  </code>{" "}
                  bắn đồng thời vào ghế cuối và Playwright kiểm thử toàn trình Sinh viên ↔
                  Điều phối viên.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team anti_antigravity Section */}
        <section id="team" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                ĐỘI NGŨ PHÁT TRIỂN · ANTI_ANTIGRAVITY
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                5 Thành viên chuyên trách
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Nhấn vào từng thành viên để xem hồ sơ chuyên môn, đóng góp kiến trúc và kỹ
                năng nổi bật.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["ALL", "BA/PM", "Backend", "Frontend", "QA/DevOps"] as const).map(
                (group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setMemberFilter(group)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      memberFilter === group
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {group === "ALL" ? "Tất cả (5)" : group}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleMembers.map((member) => (
              <motion.article
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl font-mono text-sm font-bold text-white ${member.accentColor}`}
                    >
                      {member.initials}
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700">
                      {member.studentId}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {member.fullName}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">
                    {member.roleTitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {member.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveMember(member)}
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                >
                  <span>Xem hồ sơ chuyên gia</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <p className="font-semibold text-slate-800">
            Team anti_antigravity · Đề tài 01: Quản lý đăng ký chỗ F-BUS theo chuyến
          </p>
          <p className="font-mono">Next.js · TypeScript · Motion · PostgreSQL Architecture</p>
        </div>
      </footer>

      {/* Member Detail Slide-Over / Modal */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActiveMember(null)}
                aria-label="Đóng hồ sơ"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4 pr-10">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-mono text-base font-bold text-white ${activeMember.accentColor}`}
                >
                  {activeMember.initials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {activeMember.fullName}
                    </h3>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                      {activeMember.studentId}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-orange-600">
                    {activeMember.roleTitle}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeMember.bio}
              </p>

              <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-700">
                  Vai trò trong dự án F-BUS
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {activeMember.fbusResponsibility}
                </p>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Thành tựu & Điểm nhấn chuyên môn
                </p>
                <ul className="mt-2 space-y-2">
                  {activeMember.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Công nghệ & Kỹ năng
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeMember.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={`mailto:${activeMember.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{activeMember.email}</span>
                </a>
                <a
                  href={activeMember.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-900"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
