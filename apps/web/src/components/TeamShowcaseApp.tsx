"use client";

import { useCallback, useEffect, useState } from "react";
import type { TeamInfo } from "@team-showcase/contracts";
import { defaultTeamApiClient, type TeamApiClient } from "@/lib/api";
import { HeroSection } from "./HeroSection";
import { SiteFooter, SiteHeader } from "./SiteChrome";

interface TeamShowcaseAppProps {
  apiClient?: TeamApiClient;
}

export function TeamShowcaseApp({ apiClient = defaultTeamApiClient }: TeamShowcaseAppProps) {
  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [teamLoading, setTeamLoading] = useState(true);
  const [teamError, setTeamError] = useState<string | null>(null);

  const loadTeam = useCallback(
    async (signal?: AbortSignal) => {
      setTeamLoading(true);
      setTeamError(null);
      try {
        const data = await apiClient.getTeamInfo(signal);
        setTeam(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setTeamError(err instanceof Error ? err.message : "Không thể tải thông tin team.");
      } finally {
        setTeamLoading(false);
      }
    },
    [apiClient]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadTeam(controller.signal);
    return () => controller.abort();
  }, [loadTeam]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader teamName={team?.name} />

      <main className="flex-1">
        {teamLoading && (
          <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-busy="true">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-4 h-6 w-96 max-w-full animate-pulse rounded-lg bg-slate-200" />
          </section>
        )}

        {!teamLoading && teamError && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900">
              <p className="font-semibold">Không thể tải thông tin tổng quan nhóm</p>
              <p className="mt-1 text-sm text-rose-700">{teamError}</p>
              <button
                type="button"
                onClick={() => void loadTeam()}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Thử lại
              </button>
            </div>
          </section>
        )}

        {!teamLoading && !teamError && team && <HeroSection team={team} />}

        <section
          id="team-members"
          aria-labelledby="team-members-heading"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <h2 id="team-members-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            Đội ngũ thành viên (PM, BA, FE, BE)
          </h2>
          <p className="mt-2 text-slate-600">
            Hồ sơ chi tiết và bộ lọc vai trò đang được tích hợp ở task tiếp theo (#6).
          </p>
        </section>
      </main>

      <SiteFooter team={team} />
    </div>
  );
}
