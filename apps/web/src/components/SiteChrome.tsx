"use client";

import type { TeamInfo } from "@team-showcase/contracts";

interface SiteHeaderProps {
  teamName?: string;
}

export function SiteHeader({ teamName = "QuadCore Studio" }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white">
            QC
          </span>
          <span>{teamName}</span>
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-2 sm:gap-4">
          <a
            href="#team-members"
            className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Đội ngũ
          </a>
          <a
            href="#contact-section"
            className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Liên hệ
          </a>
        </nav>
      </div>
    </header>
  );
}

interface SiteFooterProps {
  team?: TeamInfo | null;
}

export function SiteFooter({ team }: SiteFooterProps) {
  return (
    <footer
      id="contact-section"
      className="border-t border-slate-200 bg-white py-10 text-sm text-slate-600"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-slate-900">{team?.name ?? "QuadCore Studio"}</p>
          <p className="mt-1 text-slate-500">
            Sẵn sàng đồng hành cùng đối tác & doanh nghiệp từ giai đoạn MVP đến mở rộng hệ thống.
          </p>
        </div>

        {team?.contactEmail && (
          <a
            href={`mailto:${team.contactEmail}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {team.contactEmail}
          </a>
        )}
      </div>
    </footer>
  );
}
