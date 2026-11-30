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
import {
  ErrorStateBanner,
  HeroSkeleton,
  MemberGridSkeleton,
} from "./FeedbackStates";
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
        setTeamError(
          err instanceof Error
            ? err.message
            : "Không thể tải thông tin tổng quan nhóm. Vui lòng thử lại."
        );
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
          err instanceof Error
            ? err.message
            : "Không thể tải danh sách thành viên. Vui lòng thử lại."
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
          err instanceof Error
            ? err.message
            : "Không thể tải hồ sơ chi tiết thành viên. Vui lòng thử lại."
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
        {teamLoading && <HeroSkeleton />}

        {!teamLoading && teamError && (
          <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <ErrorStateBanner
              testId="hero-error"
              title="Không thể tải thông tin tổng quan nhóm"
              message={teamError}
              onRetry={() => void loadTeam()}
            />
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

          {membersLoading && <MemberGridSkeleton />}

          {!membersLoading && membersError && (
            <div className="mt-8">
              <ErrorStateBanner
                testId="members-error"
                title="Không thể tải danh sách thành viên"
                message={membersError}
                onRetry={() => void loadMembers(activeRole)}
              />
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
