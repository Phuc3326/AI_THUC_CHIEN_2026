import {
  ApiErrorSchema,
  MemberDetailResponseSchema,
  MembersResponseSchema,
  TeamResponseSchema,
  type MemberDetail,
  type MemberSummary,
  type RoleFilter,
  type TeamInfo,
} from "@team-showcase/contracts";
import type { ZodType } from "zod";

export class ApiClientError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(message: string, code = "API_ERROR", status = 500) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.status = status;
  }
}

export interface TeamApiClient {
  getTeamInfo(signal?: AbortSignal): Promise<TeamInfo>;
  getMembers(role?: RoleFilter, signal?: AbortSignal): Promise<MemberSummary[]>;
  getMemberDetail(idOrSlug: string, signal?: AbortSignal): Promise<MemberDetail>;
}

const DEFAULT_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

async function requestJson<T>(
  url: string,
  schema: ZodType<T>,
  signal?: AbortSignal
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    throw new ApiClientError(
      "Không thể kết nối đến máy chủ dữ liệu. Vui lòng kiểm tra kết nối mạng và thử lại.",
      "NETWORK_ERROR",
      0
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await response.json();
  } catch {
    throw new ApiClientError(
      `Máy chủ trả về phản hồi không hợp lệ (HTTP ${response.status}).`,
      "INVALID_JSON",
      response.status
    );
  }

  if (!response.ok) {
    const parsedErr = ApiErrorSchema.safeParse(rawBody);
    if (parsedErr.success) {
      throw new ApiClientError(
        parsedErr.data.error.message,
        parsedErr.data.error.code,
        response.status
      );
    }
    throw new ApiClientError(
      `Yêu cầu thất bại với mã HTTP ${response.status}.`,
      "HTTP_ERROR",
      response.status
    );
  }

  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    throw new ApiClientError(
      "Dữ liệu từ máy chủ không khớp với schema hợp đồng.",
      "SCHEMA_MISMATCH",
      502
    );
  }

  return parsed.data;
}

export function createTeamApiClient(baseUrl: string = DEFAULT_BASE_URL): TeamApiClient {
  const normalizedBase = baseUrl.replace(/\/+$/, "");

  return {
    async getTeamInfo(signal?: AbortSignal): Promise<TeamInfo> {
      const result = await requestJson(
        `${normalizedBase}/api/v1/team`,
        TeamResponseSchema,
        signal
      );
      return result.data;
    },

    async getMembers(role: RoleFilter = "ALL", signal?: AbortSignal): Promise<MemberSummary[]> {
      const query = role === "ALL" ? "" : `?role=${encodeURIComponent(role)}`;
      const result = await requestJson(
        `${normalizedBase}/api/v1/members${query}`,
        MembersResponseSchema,
        signal
      );
      return result.data;
    },

    async getMemberDetail(idOrSlug: string, signal?: AbortSignal): Promise<MemberDetail> {
      const result = await requestJson(
        `${normalizedBase}/api/v1/members/${encodeURIComponent(idOrSlug)}`,
        MemberDetailResponseSchema,
        signal
      );
      return result.data;
    },
  };
}

export const defaultTeamApiClient = createTeamApiClient();
