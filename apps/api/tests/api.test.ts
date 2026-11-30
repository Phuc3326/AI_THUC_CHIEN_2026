import request from "supertest";
import { describe, expect, it } from "vitest";
import {
  ApiErrorSchema,
  HealthResponseSchema,
  MemberDetailResponseSchema,
  MembersResponseSchema,
  TeamResponseSchema,
} from "@team-showcase/contracts";
import { createApp } from "../src/app.js";
import { SeedTeamRepository, type TeamRepository } from "../src/repository.js";

describe("Team Showcase REST API (/api/v1)", () => {
  const app = createApp({ repository: new SeedTeamRepository() });

  it("GET /api/v1/health returns 200 ok", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    const parsed = HealthResponseSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
  });

  it("GET /api/v1/team returns validated TeamInfo", async () => {
    const res = await request(app).get("/api/v1/team");
    expect(res.status).toBe(200);
    const parsed = TeamResponseSchema.parse(res.body);
    expect(parsed.data.name).toBe("QuadCore Studio");
    expect(parsed.data.ctaLabel.length).toBeGreaterThan(0);
  });

  it("GET /api/v1/members returns all 4 roles by default and with ?role=ALL", async () => {
    const resDefault = await request(app).get("/api/v1/members");
    expect(resDefault.status).toBe(200);
    const parsedDefault = MembersResponseSchema.parse(resDefault.body);
    expect(parsedDefault.total).toBe(4);
    expect(parsedDefault.data.map((m) => m.role)).toEqual(["PM", "BA", "FE", "BE"]);

    const resAll = await request(app).get("/api/v1/members?role=ALL");
    expect(resAll.status).toBe(200);
    expect(MembersResponseSchema.parse(resAll.body).total).toBe(4);
  });

  it.each(["PM", "BA", "FE", "BE"] as const)(
    "GET /api/v1/members?role=%s filters accurately",
    async (role) => {
      const res = await request(app).get(`/api/v1/members?role=${role}`);
      expect(res.status).toBe(200);
      const parsed = MembersResponseSchema.parse(res.body);
      expect(parsed.total).toBe(1);
      expect(parsed.data[0]?.role).toBe(role);
    }
  );

  it("GET /api/v1/members?role=INVALID returns 400 structured error", async () => {
    const res = await request(app).get("/api/v1/members?role=QA");
    expect(res.status).toBe(400);
    const parsed = ApiErrorSchema.parse(res.body);
    expect(parsed.error.code).toBe("INVALID_ROLE");
  });

  it("GET /api/v1/members/:id resolves by id and by slug, returning 404 when missing", async () => {
    const byId = await request(app).get("/api/v1/members/pm-minh-anh");
    expect(byId.status).toBe(200);
    const parsedById = MemberDetailResponseSchema.parse(byId.body);
    expect(parsedById.data.role).toBe("PM");
    expect(parsedById.data.notableProjects.length).toBeGreaterThan(0);

    const bySlug = await request(app).get("/api/v1/members/huynh-huu-phuc");
    expect(bySlug.status).toBe(200);
    expect(MemberDetailResponseSchema.parse(bySlug.body).data.role).toBe("BE");

    const missing = await request(app).get("/api/v1/members/non-existent");
    expect(missing.status).toBe(404);
    expect(ApiErrorSchema.parse(missing.body).error.code).toBe("MEMBER_NOT_FOUND");
  });

  it("returns 503 on healthcheck and 500 on route failure when repository throws", async () => {
    const brokenRepo: TeamRepository = {
      isHealthy: async () => false,
      getTeamInfo: async () => {
        throw new Error("DB unavailable");
      },
      listMembers: async () => {
        throw new Error("DB unavailable");
      },
      getMemberByIdOrSlug: async () => {
        throw new Error("DB unavailable");
      },
    };
    const brokenApp = createApp({ repository: brokenRepo });

    const health = await request(brokenApp).get("/api/v1/health");
    expect(health.status).toBe(503);
    expect(ApiErrorSchema.parse(health.body).error.code).toBe("SERVICE_UNAVAILABLE");

    const team = await request(brokenApp).get("/api/v1/team");
    expect(team.status).toBe(500);
    expect(ApiErrorSchema.parse(team.body).error.code).toBe("INTERNAL_ERROR");
  });
});
