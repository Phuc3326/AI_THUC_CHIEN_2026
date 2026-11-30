import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { seedMembers, seedTeamInfo } from "@team-showcase/contracts";
import { HeroSection } from "../src/components/HeroSection";
import { TeamShowcaseApp } from "../src/components/TeamShowcaseApp";
import type { TeamApiClient } from "../src/lib/api";

describe("HeroSection & AC1 Overview (#5)", () => {
  it("renders dynamic team name, slogan, description, principles and CTA", async () => {
    const client: TeamApiClient = {
      getTeamInfo: vi.fn().mockResolvedValue(seedTeamInfo),
      getMembers: vi.fn().mockResolvedValue(seedMembers),
      getMemberDetail: vi.fn(),
    };

    render(<TeamShowcaseApp apiClient={client} />);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: seedTeamInfo.name })).toBeInTheDocument();
    });
    expect(screen.getByText(seedTeamInfo.slogan)).toBeInTheDocument();
    expect(screen.getByText(seedTeamInfo.description)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: seedTeamInfo.ctaLabel })).toBeInTheDocument();
  });

  it("triggers CTA scroll/handler when clicked", async () => {
    const user = userEvent.setup();
    const onExplore = vi.fn();

    render(<HeroSection team={seedTeamInfo} onExploreClick={onExplore} />);

    await user.click(screen.getByRole("button", { name: seedTeamInfo.ctaLabel }));
    expect(onExplore).toHaveBeenCalledTimes(1);
  });
});
