import { z } from "zod";

export const ROLES = ["PM", "BA", "FE", "BE"] as const;
export const ROLE_FILTERS = ["ALL", ...ROLES] as const;

export const RoleSchema = z.enum(ROLES);
export type Role = z.infer<typeof RoleSchema>;

export const RoleFilterSchema = z.enum(ROLE_FILTERS);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const TeamHighlightSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});
export type TeamHighlight = z.infer<typeof TeamHighlightSchema>;

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  workingPrinciples: z.array(z.string().min(1)).min(1),
  highlights: z.array(TeamHighlightSchema).optional(),
  ctaLabel: z.string().min(1),
  secondaryCtaLabel: z.string().min(1).optional(),
  contactEmail: z.string().email().optional(),
});
export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const NotableProjectSchema = z.object({
  title: z.string().min(1),
  roleInProject: z.string().min(1),
  summary: z.string().min(1),
  impact: z.string().min(1).optional(),
  url: z.string().url().optional(),
});
export type NotableProject = z.infer<typeof NotableProjectSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  portfolio: z.string().url().optional(),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  fullName: z.string().min(1),
  role: RoleSchema,
  title: z.string().min(1),
  avatarUrl: z.string().min(1),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
});
export type MemberSummary = z.infer<typeof MemberSummarySchema>;

export const MemberDetailSchema = MemberSummarySchema.extend({
  location: z.string().min(1).optional(),
  yearsOfExperience: z.number().int().nonnegative().optional(),
  experience: z.array(z.string().min(1)).min(1),
  notableProjects: z.array(NotableProjectSchema).min(1),
  links: ContactLinksSchema,
});
export type MemberDetail = z.infer<typeof MemberDetailSchema>;

export const HealthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.string().min(1),
  timestamp: z.string().min(1),
});
export type HealthResponse = z.infer<typeof HealthResponseSchema>;

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
  }),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

export const TeamResponseSchema = z.object({
  data: TeamInfoSchema,
});
export type TeamResponse = z.infer<typeof TeamResponseSchema>;

export const MembersResponseSchema = z.object({
  data: z.array(MemberSummarySchema),
  total: z.number().int().nonnegative(),
});
export type MembersResponse = z.infer<typeof MembersResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  data: MemberDetailSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;
