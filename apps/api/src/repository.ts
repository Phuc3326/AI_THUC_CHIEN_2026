import {
  seedMembers,
  seedTeamInfo,
  toMemberSummary,
  type MemberDetail,
  type MemberSummary,
  type Role,
  type TeamInfo,
} from "@team-showcase/contracts";

export interface TeamRepository {
  isHealthy(): Promise<boolean>;
  getTeamInfo(): Promise<TeamInfo>;
  listMembers(role?: Role): Promise<MemberSummary[]>;
  getMemberByIdOrSlug(idOrSlug: string): Promise<MemberDetail | null>;
}

/**
 * In-memory repository backed by Zod-validated seed data.
 * Designed behind TeamRepository so Phase 2 (#10) can swap in SQLite/PostgreSQL cleanly.
 */
export class SeedTeamRepository implements TeamRepository {
  private readonly teamInfo: TeamInfo;
  private readonly members: readonly MemberDetail[];

  constructor(teamInfo: TeamInfo = seedTeamInfo, members: readonly MemberDetail[] = seedMembers) {
    this.teamInfo = teamInfo;
    this.members = members;
  }

  async isHealthy(): Promise<boolean> {
    return this.members.length > 0 && this.teamInfo.name.length > 0;
  }

  async getTeamInfo(): Promise<TeamInfo> {
    return this.teamInfo;
  }

  async listMembers(role?: Role): Promise<MemberSummary[]> {
    const filtered = role
      ? this.members.filter((member) => member.role === role)
      : this.members;
    return filtered.map(toMemberSummary);
  }

  async getMemberByIdOrSlug(idOrSlug: string): Promise<MemberDetail | null> {
    const normalized = idOrSlug.trim().toLowerCase();
    const match = this.members.find(
      (member) =>
        member.id.toLowerCase() === normalized ||
        member.slug.toLowerCase() === normalized
    );
    return match ?? null;
  }
}
