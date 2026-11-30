import { describe, expect, it } from "vitest";
import {
  MemberDetailSchema,
  MemberSummarySchema,
  RoleFilterSchema,
  RoleSchema,
  TeamInfoSchema,
  seedMembers,
  seedTeamInfo,
} from "../src/index.js";

describe("@team-showcase/contracts schemas & seed data", () => {
  it("accepts the 4 sanctioned MVP roles and filter values", () => {
    for (const role of ["PM", "BA", "FE", "BE"] as const) {
      expect(RoleSchema.parse(role)).toBe(role);
      expect(RoleFilterSchema.parse(role)).toBe(role);
    }
    expect(RoleFilterSchema.parse("ALL")).toBe("ALL");
  });

  it("rejects invalid roles and missing required fields", () => {
    expect(RoleSchema.safeParse("QA").success).toBe(false);
    expect(RoleSchema.safeParse("").success).toBe(false);

    const missingName = MemberSummarySchema.safeParse({
      id: "mem-1",
      slug: "mem-1",
      role: "PM",
      title: "Product Manager",
      avatarUrl: "/avatars/pm.svg",
      shortBio: "Leads product",
      skills: ["Roadmap"],
    });
    expect(missingName.success).toBe(false);

    const invalidEmail = MemberDetailSchema.safeParse({
      id: "mem-1",
      slug: "mem-1",
      fullName: "Nguyen Minh Anh",
      role: "PM",
      title: "Product Manager",
      avatarUrl: "/avatars/pm.svg",
      shortBio: "Leads product",
      skills: ["Roadmap"],
      experience: ["5 years PM"],
      notableProjects: [
        {
          title: "Core Platform",
          roleInProject: "PM",
          summary: "Delivered MVP in 6 weeks.",
        },
      ],
      links: {
        email: "not-an-email",
      },
    });
    expect(invalidEmail.success).toBe(false);
  });

  it("provides valid TeamInfo seed data", () => {
    const parsed = TeamInfoSchema.safeParse(seedTeamInfo);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name.length).toBeGreaterThan(2);
      expect(parsed.data.slogan.length).toBeGreaterThan(5);
      expect(parsed.data.ctaLabel.length).toBeGreaterThan(2);
    }
  });

  it("provides 4 complete, unique member profiles covering PM, BA, FE, BE", () => {
    expect(seedMembers).toHaveLength(4);
    const roles = new Set(seedMembers.map((m) => m.role));
    expect(roles).toEqual(new Set(["PM", "BA", "FE", "BE"]));

    for (const member of seedMembers) {
      const parsed = MemberDetailSchema.safeParse(member);
      expect(parsed.success).toBe(true);
      expect(member.experience.length).toBeGreaterThan(0);
      expect(member.notableProjects.length).toBeGreaterThan(0);
      expect(member.links.email).toContain("@");
    }
  });
});
