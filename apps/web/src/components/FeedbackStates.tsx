"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export function HeroSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Đang tải thông tin tổng quan nhóm"
      data-testid="hero-loading"
      className="border-b border-slate-200/80 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-7 w-56 animate-pulse rounded-full bg-slate-200" />
            <div className="h-12 w-72 max-w-full animate-pulse rounded-xl bg-slate-200" />
            <div className="h-6 w-full max-w-xl animate-pulse rounded-lg bg-slate-200" />
            <div className="h-20 w-full max-w-2xl animate-pulse rounded-xl bg-slate-100" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-40 animate-pulse rounded-xl bg-indigo-200/70" />
              <div className="h-11 w-36 animate-pulse rounded-xl bg-slate-200" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-50" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MemberGridSkeleton() {
  return (
    <div
      className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
      aria-busy="true"
      aria-label="Đang tải danh sách thành viên"
      data-testid="members-loading"
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="flex h-[340px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
        >
          <div>
            <div className="flex items-start justify-between">
              <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-200" />
              <div className="h-6 w-12 animate-pulse rounded-full bg-slate-200" />
            </div>
            <div className="mt-4 h-6 w-3/4 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-2 h-4 w-1/2 animate-pulse rounded-lg bg-slate-100" />
            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <div className="h-6 w-16 animate-pulse rounded-lg bg-slate-100" />
              <div className="h-6 w-20 animate-pulse rounded-lg bg-slate-100" />
              <div className="h-6 w-14 animate-pulse rounded-lg bg-slate-100" />
            </div>
          </div>
          <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

interface ErrorStateBannerProps {
  title: string;
  message: string;
  onRetry: () => void;
  testId?: string;
}

export function ErrorStateBanner({
  title,
  message,
  onRetry,
  testId,
}: ErrorStateBannerProps) {
  return (
    <div
      role="alert"
      data-testid={testId}
      className="rounded-2xl border border-rose-200 bg-rose-50/90 p-6 text-rose-950 shadow-xs"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-bold text-rose-950">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-rose-800">{message}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Thử lại</span>
        </button>
      </div>
    </div>
  );
}
