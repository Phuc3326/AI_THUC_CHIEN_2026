"use client";

import type { TeamInfo } from "@team-showcase/contracts";
import { ArrowDownRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

interface HeroSectionProps {
  team: TeamInfo;
  onExploreClick?: () => void;
}

export function HeroSection({ team, onExploreClick }: HeroSectionProps) {
  const handleScrollToMembers = () => {
    if (onExploreClick) {
      onExploreClick();
      return;
    }
    const target = document.getElementById("team-members");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-labelledby="hero-team-name"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-slate-100/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Product Delivery Squad · PM · BA · FE · BE</span>
            </div>

            <h1
              id="hero-team-name"
              className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]"
            >
              {team.name}
            </h1>

            <p className="mt-4 text-lg font-medium leading-relaxed text-indigo-700 sm:text-xl">
              {team.slogan}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {team.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleScrollToMembers}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <span>{team.ctaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {team.contactEmail && (
                <a
                  href={`mailto:${team.contactEmail}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>{team.secondaryCtaLabel ?? "Liên hệ hợp tác"}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Định hướng làm việc
              </h2>
              <ul className="mt-4 space-y-3">
                {team.workingPrinciples.map((principle) => (
                  <li key={principle} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{principle}</span>
                  </li>
                ))}
              </ul>

              {team.highlights && team.highlights.length > 0 && (
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                  {team.highlights.map((item) => (
                    <div key={item.label} className="rounded-xl bg-slate-50 p-3">
                      <dt className="text-[11px] font-medium text-slate-500">{item.label}</dt>
                      <dd className="mt-1 text-sm font-bold text-slate-900">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
