"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RoleFilterSchema,
  type MemberDetail,
  type MemberSummary,
  type RoleFilter,
  type TeamInfo,
} from "@team-showcase/contracts";
import { defaultTeamApiClient, type TeamApiClient } from "@/lib/api";
import { HeroSection } from "./HeroSection";
import { MemberCard } from "./MemberCard";
import { MemberDetailModal } from "./MemberDetailModal";
import { RoleFilterBar } from "./RoleFilterBar";
import { SiteFooter, SiteHeader } from "./SiteChrome";

interface TeamShowcaseAppProps {
  apiClient?: TeamApiClient;
  initialRole?: RoleFilter;
}

function readInitialRoleFromUrl(fallback: RoleFilter): RoleFilter {
  if (typeof window === "undefined") return fallback;
  const param = new URLSearchParams(window.location.search).get("role")?.toUpperCase();
  const parsed = RoleFilterSchema.safeParse(param);
  return parsed.success ? parsed.data : fallback;
}

export function TeamShowcaseApp({
  apiClient = defaultTeamApiClient,
  initialRole = "ALL",
}: TeamShowcaseAppProps) {
  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [teamLoading, setTeamLoading] = useState(true);
  const [teamError, setTeamError] = useState<string | null>(null);

  const [activeRole, setActiveRole] = useState<RoleFilter>(() =>
    readInitialRoleFromUrl(initialRole)
  );
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [membersLoading, setMembersLoading] = useState(true);
  const [membersError, setMembersError] = useState<string | null>(null);

  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [memberDetail, setMemberDetail] = useState<MemberDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const loadTeam = useCallback(
    async (signal?: AbortSignal) => {
      setTeamLoading(true);
      setTeamError(null);
      try {
        const data = await apiClient.getTeamInfo(signal);
        setTeam(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setTeamError(err instanceof Error ? err.message : "Không thể tải thông tin team.");
      } finally {
        setTeamLoading(false);
      }
    },
    [apiClient]
  );

  const loadMembers = useCallback(
    async (role: RoleFilter, signal?: AbortSignal) => {
      setMembersLoading(true);
      setMembersError(null);
      try {
        const list = await apiClient.getMembers(role, signal);
        setMembers(list);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setMembersError(
          err instanceof Error ? err.message : "Không thể tải danh sách thành viên."
        );
      } finally {
        setMembersLoading(false);
      }
    },
    [apiClient]
  );

  const loadMemberDetail = useCallback(
    async (memberId: string, signal?: AbortSignal) => {
      setDetailLoading(true);
      setDetailError(null);
      setMemberDetail(null);
      try {
        const detail = await apiClient.getMemberDetail(memberId, signal);
        setMemberDetail(detail);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setDetailError(
          err instanceof Error ? err.message : "Không thể tải hồ sơ chi tiết thành viên."
        );
      } finally {
        setDetailLoading(false);
      }
    },
    [apiClient]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadTeam(controller.signal);
    return () => controller.abort();
  }, [loadTeam]);

  useEffect(() => {
    const controller = new AbortController();
    void loadMembers(activeRole, controller.signal);
    return () => controller.abort();
  }, [activeRole, loadMembers]);

  useEffect(() => {
    if (!selectedMemberId) return;
    const controller = new AbortController();
    void loadMemberDetail(selectedMemberId, controller.signal);
    return () => controller.abort();
  }, [selectedMemberId, loadMemberDetail]);

  const handleSelectRole = (role: RoleFilter) => {
    setActiveRole(role);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (role === "ALL") {
        url.searchParams.delete("role");
      } else {
        url.searchParams.set("role", role);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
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
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="team-members-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                Đội ngũ thành viên
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Chọn vai trò để lọc nhanh hoặc nhấn vào từng thẻ để xem hồ sơ, dự án tiêu biểu và
                thông tin liên hệ.
              </p>
            </div>

            <RoleFilterBar
              activeRole={activeRole}
              onSelectRole={handleSelectRole}
              disabled={membersLoading}
            />
          </div>

          {membersLoading && (
            <div
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
              aria-busy="true"
              data-testid="members-loading"
            >
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                />
              ))}
            </div>
          )}

          {!membersLoading && membersError && (
            <div
              role="alert"
              className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900"
            >
              <p className="font-semibold">Không thể tải danh sách thành viên</p>
              <p className="mt-1 text-sm text-rose-700">{membersError}</p>
              <button
                type="button"
                onClick={() => void loadMembers(activeRole)}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Thử lại
              </button>
            </div>
          )}

          {!membersLoading && !membersError && members.length === 0 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
              Không tìm thấy thành viên phù hợp với bộ lọc hiện tại.
            </div>
          )}

          {!membersLoading && !membersError && members.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onSelect={(id) => setSelectedMemberId(id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter team={team} />

      <MemberDetailModal
        isOpen={selectedMemberId !== null}
        member={memberDetail}
        loading={detailLoading}
        error={detailError}
        onClose={() => {
          setSelectedMemberId(null);
          setMemberDetail(null);
          setDetailError(null);
        }}
        onRetry={() => {
          if (selectedMemberId) {
            void loadMemberDetail(selectedMemberId);
          }
        }}
      />
    </div>
  );
}
