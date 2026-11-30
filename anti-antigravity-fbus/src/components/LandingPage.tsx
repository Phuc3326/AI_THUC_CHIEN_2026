"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Mail, X } from "lucide-react";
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
    label: "Bắt buộc",
    className: "border-slate-900 bg-slate-900 text-white",
  },
  recommended: {
    label: "Đề xuất thêm",
    className: "border-orange-200 bg-orange-50 text-orange-700",
  },
  "nice-to-have": {
    label: "Mở rộng",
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
      {/* Minimal Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="text-base font-extrabold tracking-tight text-slate-900">
            anti_antigravity
          </a>

          <nav className="flex items-center gap-2 sm:gap-4">
            <a
              href="#features"
              className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
            >
              Chức năng
            </a>
            <a
              href="#highlights"
              className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
            >
              Điểm nhấn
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
        {/* Hero Section */}
        <section className="dot-grid border-b border-slate-200/80">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-6"
              >
                <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold text-orange-700">
                  Đề tài 01 · Team anti_antigravity
                </span>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                  Quản lý đăng ký chỗ{" "}
                  <span className="text-orange-600">F-BUS</span> theo chuyến
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  Hệ thống đặt chỗ xe buýt sinh viên rõ ràng, minh bạch: xử lý chính xác ghế
                  cuối khi nhiều người đặt cùng lúc, tự động đôn hàng chờ khi có người hủy và
                  hỗ trợ điểm danh lên xe tại bến.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs text-slate-500">Tác nhân</p>
                    <p className="mt-1 text-lg font-bold text-slate-900">2 Vai trò</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs text-slate-500">Chức năng</p>
                    <p className="mt-1 text-lg font-bold text-slate-900">11 Luồng</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs text-slate-500">Độ chính xác</p>
                    <p className="mt-1 text-lg font-bold text-orange-600">0% Vượt chỗ</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#features"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    <span>Xem danh sách chức năng</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#team"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900"
                  >
                    Thành viên nhóm
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-6"
              >
                <ConcurrencyDemo />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Explorer */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Chức năng theo vai trò
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Bao gồm 5 yêu cầu gốc của đề tài và các tính năng bổ sung thiết thực.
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
                    className={`flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition ${
                      isFocused
                        ? "border-orange-500 bg-orange-50/30 ring-1 ring-orange-500"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-400">#{feat.code}</span>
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
                      <span className="text-xs font-medium text-orange-700">
                        ↳ {feat.note}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Acceptance Highlights */}
        <section
          id="highlights"
          className="border-y border-slate-200/80 bg-slate-50/70 py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Điểm nhấn nghiệm thu đề tài
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  01 · Tranh chấp ghế cuối
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  Không bao giờ vượt quá sức chứa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Khi nhiều sinh viên cùng bấm đặt ghế cuối cùng lúc, hệ thống chỉ xác nhận
                  duy nhất một lượt và tự động xếp các lượt còn lại vào hàng chờ.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  02 · Hàng chờ công bằng
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  Hủy chỗ là tự động đôn người đầu hàng
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Người đến trước được xếp trước. Ngay khi một vé đã xác nhận bị hủy, người
                  đứng vị trí #1 lập tức được chuyển thành Đã có chỗ.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  03 · Vận hành tại bến
                </p>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  Điểm danh và thông báo kịp thời
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Điều phối viên đánh dấu sinh viên đã lên xe, đối chiếu trực tiếp với sức
                  chứa và hệ thống gửi nhắc giờ đón hoặc báo đổi lịch chuyến.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team anti_antigravity */}
        <section id="team" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Thành viên nhóm anti_antigravity
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Chọn từng thành viên để xem chi tiết vai trò và đóng góp trong dự án.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["ALL", "BA/PM", "Backend", "Frontend", "QA"] as const).map((group) => (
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
              ))}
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
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white ${member.accentColor}`}
                    >
                      {member.initials}
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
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
                        className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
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
                  <span>Xem chi tiết</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <p className="font-semibold text-slate-800">
            Team anti_antigravity · Đề tài 01: Quản lý đăng ký chỗ F-BUS theo chuyến
          </p>
          <p>AI Thực Chiến 2026</p>
        </div>
      </footer>

      {/* Member Detail Modal */}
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
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-white ${activeMember.accentColor}`}
                >
                  {activeMember.initials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {activeMember.fullName}
                    </h3>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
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
                <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                  Phụ trách trong đề tài F-BUS
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {activeMember.fbusResponsibility}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Đóng góp nổi bật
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
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kỹ năng chính
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeMember.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <a
                  href={`mailto:${activeMember.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{activeMember.email}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
