"use client";

import { useEffect } from "react";
import type { MemberDetail } from "@team-showcase/contracts";
import {
  Briefcase,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import { MemberAvatar } from "./MemberCard";
import { RoleBadge } from "./RoleBadge";

interface MemberDetailModalProps {
  isOpen: boolean;
  member: MemberDetail | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
  onRetry: () => void;
}

export function MemberDetailModal({
  isOpen,
  member,
  loading,
  error,
  onClose,
  onRetry,
}: MemberDetailModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      data-testid="member-detail-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hồ sơ thành viên"
          className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {loading && (
          <div className="space-y-4 py-4" aria-busy="true" data-testid="member-modal-loading">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 animate-pulse rounded-2xl bg-slate-200" />
              <div className="space-y-2">
                <div className="h-6 w-48 animate-pulse rounded-lg bg-slate-200" />
                <div className="h-4 w-36 animate-pulse rounded-lg bg-slate-200" />
              </div>
            </div>
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-200" />
            <div className="h-28 w-full animate-pulse rounded-xl bg-slate-200" />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-rose-900">
            <h3 id="member-modal-title" className="text-base font-bold">
              Không thể tải chi tiết thành viên
            </h3>
            <p className="mt-1 text-sm text-rose-700">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && member && (
          <div>
            <div className="flex flex-col gap-4 pr-10 sm:flex-row sm:items-center">
              <MemberAvatar
                src={member.avatarUrl}
                fullName={member.fullName}
                role={member.role}
                sizeClass="h-20 w-20"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id="member-modal-title"
                    className="text-2xl font-bold tracking-tight text-slate-900"
                  >
                    {member.fullName}
                  </h3>
                  <RoleBadge role={member.role} />
                </div>
                <p className="mt-1 text-base font-medium text-indigo-700">{member.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  {member.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {member.location}
                    </span>
                  )}
                  {member.yearsOfExperience !== undefined && (
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {member.yearsOfExperience}+ năm kinh nghiệm
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-700">{member.shortBio}</p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Kỹ năng chuyên môn
              </h4>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Kinh nghiệm nổi bật
              </h4>
              <ul className="mt-2.5 space-y-2">
                {member.experience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                Dự án tiêu biểu
              </h4>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                {member.notableProjects.map((project) => (
                  <div
                    key={project.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="font-semibold text-slate-900">{project.title}</h5>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Xem dự án ${project.title}`}
                          className="text-slate-400 hover:text-indigo-600"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-indigo-600">
                      {project.roleInProject}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                    {project.impact && (
                      <p className="mt-2 text-xs font-semibold text-emerald-700">
                        {project.impact}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Liên hệ & Hồ sơ
              </h4>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${member.links.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
                {member.links.linkedin && (
                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    <Linkedin className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {member.links.github && (
                  <a
                    href={member.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    <Github className="h-4 w-4 text-slate-800" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {member.links.portfolio && (
                  <a
                    href={member.links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    <Globe className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Portfolio</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
