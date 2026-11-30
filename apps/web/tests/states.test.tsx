import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  seedMembers,
  seedTeamInfo,
  toMemberSummary,
  type MemberSummary,
  type TeamInfo,
} from "@team-showcase/contracts";
import { TeamShowcaseApp } from "../src/components/TeamShowcaseApp";
import type { TeamApiClient } from "../src/lib/api";

describe("Loading Skeletons, Error Fallbacks & Retry Recovery (#7)", () => {
  it("shows loading skeletons while team and members requests are in flight", async () => {
    let resolveTeam!: (value: TeamInfo) => void;
    let resolveMembers!: (value: MemberSummary[]) => void;

    const client: TeamApiClient = {
      getTeamInfo: vi.fn(
        () =>
          new Promise<TeamInfo>((resolve) => {
            resolveTeam = resolve;
          })
      ),
      getMembers: vi.fn(
        () =>
          new Promise<MemberSummary[]>((resolve) => {
            resolveMembers = resolve;
          })
      ),
      getMemberDetail: vi.fn(),
    };

    render(<TeamShowcaseApp apiClient={client} />);

    expect(screen.getByTestId("hero-loading")).toBeInTheDocument();
    expect(screen.getByTestId("members-loading")).toBeInTheDocument();

    resolveTeam(seedTeamInfo);
    resolveMembers(seedMembers.map(toMemberSummary));

    await waitFor(() => {
      expect(screen.queryByTestId("hero-loading")).not.toBeInTheDocument();
      expect(screen.queryByTestId("members-loading")).not.toBeInTheDocument();
    });
    expect(screen.getByRole("heading", { name: seedTeamInfo.name })).toBeInTheDocument();
    expect(screen.getByTestId("member-card-PM")).toBeInTheDocument();
  });

  it("displays friendly error banner on API failure and recovers on Retry", async () => {
    const user = userEvent.setup();
    const getTeamInfo = vi
      .fn()
      .mockRejectedValueOnce(new Error("Team service HTTP 500"))
      .mockResolvedValueOnce(seedTeamInfo);
    const getMembers = vi
      .fn()
      .mockRejectedValueOnce(new Error("Members service HTTP 500"))
      .mockResolvedValueOnce(seedMembers.map(toMemberSummary));

    const client: TeamApiClient = {
      getTeamInfo,
      getMembers,
      getMemberDetail: vi.fn(),
    };

    render(<TeamShowcaseApp apiClient={client} />);

    const heroError = await screen.findByTestId("hero-error");
    const membersError = await screen.findByTestId("members-error");

    expect(within(heroError).getByText("Team service HTTP 500")).toBeInTheDocument();
    expect(within(membersError).getByText("Members service HTTP 500")).toBeInTheDocument();

    await user.click(within(heroError).getByRole("button", { name: /Thử lại/i }));
    await user.click(within(membersError).getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: seedTeamInfo.name })).toBeInTheDocument();
      expect(screen.getByTestId("member-card-BE")).toBeInTheDocument();
    });
  });

  it("recovers inside member detail modal when detail fetch fails then retries", async () => {
    const user = userEvent.setup();
    const getMemberDetail = vi
      .fn()
      .mockRejectedValueOnce(new Error("Detail timeout"))
      .mockResolvedValueOnce(seedMembers[0]!);

    const client: TeamApiClient = {
      getTeamInfo: vi.fn().mockResolvedValue(seedTeamInfo),
      getMembers: vi.fn().mockResolvedValue(seedMembers.map(toMemberSummary)),
      getMemberDetail,
    };

    render(<TeamShowcaseApp apiClient={client} />);

    const pmCard = await screen.findByTestId("member-card-PM");
    await user.click(within(pmCard).getByRole("button", { name: /Xem chi tiết/i }));

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Detail timeout")).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(within(dialog).getByText("Kinh nghiệm nổi bật")).toBeInTheDocument();
    });
  });
});
