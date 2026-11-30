import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { seedMembers, seedTeamInfo, toMemberSummary, type RoleFilter } from "@team-showcase/contracts";
import { TeamShowcaseApp } from "../src/components/TeamShowcaseApp";
import type { TeamApiClient } from "../src/lib/api";

function createMockClient(): TeamApiClient {
  return {
    getTeamInfo: vi.fn().mockResolvedValue(seedTeamInfo),
    getMembers: vi.fn().mockImplementation(async (role: RoleFilter = "ALL") => {
      const list = role === "ALL" ? seedMembers : seedMembers.filter((m) => m.role === role);
      return list.map(toMemberSummary);
    }),
    getMemberDetail: vi.fn().mockImplementation(async (id: string) => {
      const found = seedMembers.find((m) => m.id === id || m.slug === id);
      if (!found) throw new Error("Not found");
      return found;
    }),
  };
}

describe("Team Members Grid, Role Filter & Detail Modal (#6)", () => {
  it("renders all 4 member cards (PM, BA, FE, BE) with required fields", async () => {
    const client = createMockClient();
    render(<TeamShowcaseApp apiClient={client} />);

    for (const member of seedMembers) {
      await waitFor(() => {
        expect(screen.getByTestId(`member-card-${member.role}`)).toBeInTheDocument();
      });
      const card = screen.getByTestId(`member-card-${member.role}`);
      expect(within(card).getByText(member.fullName)).toBeInTheDocument();
      expect(within(card).getByText(member.shortBio)).toBeInTheDocument();
      expect(within(card).getByRole("img")).toHaveAttribute("src", member.avatarUrl);
      expect(within(card).getByText(member.skills[0] ?? "")).toBeInTheDocument();
    }
  });

  it("filters members by role (PM, BA, FE, BE, All) and sets aria-pressed", async () => {
    const user = userEvent.setup();
    const client = createMockClient();
    render(<TeamShowcaseApp apiClient={client} />);

    await waitFor(() => {
      expect(screen.getByTestId("member-card-PM")).toBeInTheDocument();
    });

    const feButton = screen.getByRole("button", { name: "FE" });
    await user.click(feButton);

    await waitFor(() => {
      expect(feButton).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByTestId("member-card-FE")).toBeInTheDocument();
      expect(screen.queryByTestId("member-card-PM")).not.toBeInTheDocument();
    });

    const allButton = screen.getByRole("button", { name: "All" });
    await user.click(allButton);

    await waitFor(() => {
      expect(allButton).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByTestId("member-card-PM")).toBeInTheDocument();
      expect(screen.getByTestId("member-card-BE")).toBeInTheDocument();
    });
  });

  it("opens detail modal showing experience, notable projects, and safe external links, and closes on Esc", async () => {
    const user = userEvent.setup();
    const client = createMockClient();
    render(<TeamShowcaseApp apiClient={client} />);

    await waitFor(() => {
      expect(screen.getByTestId("member-card-BE")).toBeInTheDocument();
    });

    const beCard = screen.getByTestId("member-card-BE");
    await user.click(within(beCard).getByRole("button", { name: /Xem chi tiết/i }));

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Kinh nghiệm nổi bật")).toBeInTheDocument();
    expect(within(dialog).getByText("Dự án tiêu biểu")).toBeInTheDocument();
    expect(within(dialog).getByText("Unified Catalog API")).toBeInTheDocument();

    const githubLink = within(dialog).getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("renders fallback initials avatar when image fails to load", async () => {
    const client = createMockClient();
    render(<TeamShowcaseApp apiClient={client} />);

    const card = await screen.findByTestId("member-card-PM");
    const img = within(card).getByRole("img");
    fireEvent.error(img);

    expect(within(card).getByRole("img")).toHaveTextContent("MA");
  });
});
