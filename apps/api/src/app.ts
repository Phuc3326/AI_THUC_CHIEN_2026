import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import {
  RoleFilterSchema,
  type ApiError,
  type HealthResponse,
  type MemberDetailResponse,
  type MembersResponse,
  type TeamResponse,
} from "@team-showcase/contracts";
import { SeedTeamRepository, type TeamRepository } from "./repository.js";

export interface AppOptions {
  repository?: TeamRepository;
  corsOrigin?: string;
}

function sendError(res: Response, status: number, code: string, message: string): void {
  const payload: ApiError = {
    error: { code, message },
  };
  res.status(status).json(payload);
}

export function createApp(options: AppOptions = {}): express.Express {
  const repository = options.repository ?? new SeedTeamRepository();
  const corsOrigin = options.corsOrigin ?? process.env.CORS_ORIGIN ?? "*";

  const app = express();
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.get("/api/v1/health", async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const healthy = await repository.isHealthy();
      if (!healthy) {
        sendError(res, 503, "SERVICE_UNAVAILABLE", "Team data repository is not ready.");
        return;
      }
      const payload: HealthResponse = {
        status: "ok",
        service: "team-showcase-api",
        timestamp: new Date().toISOString(),
      };
      res.status(200).json(payload);
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/v1/team", async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const team = await repository.getTeamInfo();
      const payload: TeamResponse = { data: team };
      res.status(200).json(payload);
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/v1/members", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const rawRole = typeof req.query.role === "string" ? req.query.role.trim().toUpperCase() : "ALL";
      const parsedRole = RoleFilterSchema.safeParse(rawRole);
      if (!parsedRole.success) {
        sendError(
          res,
          400,
          "INVALID_ROLE",
          `Invalid role filter '${rawRole}'. Allowed values: ALL, PM, BA, FE, BE.`
        );
        return;
      }

      const roleFilter = parsedRole.data === "ALL" ? undefined : parsedRole.data;
      const members = await repository.listMembers(roleFilter);
      const payload: MembersResponse = {
        data: members,
        total: members.length,
      };
      res.status(200).json(payload);
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/v1/members/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParam = typeof req.params.id === "string" ? req.params.id : "";
      if (!idParam.trim()) {
        sendError(res, 400, "INVALID_MEMBER_ID", "Member id or slug is required.");
        return;
      }

      const member = await repository.getMemberByIdOrSlug(idParam);
      if (!member) {
        sendError(res, 404, "MEMBER_NOT_FOUND", `Member '${idParam}' was not found.`);
        return;
      }

      const payload: MemberDetailResponse = { data: member };
      res.status(200).json(payload);
    } catch (err) {
      next(err);
    }
  });

  app.use((_req: Request, res: Response) => {
    sendError(res, 404, "ROUTE_NOT_FOUND", "Endpoint not found.");
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    sendError(res, 500, "INTERNAL_ERROR", message);
  });

  return app;
}
