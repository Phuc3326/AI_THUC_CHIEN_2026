import type { Role } from "@team-showcase/contracts";

interface RoleStyle {
  label: string;
  badgeClass: string;
  avatarBgClass: string;
}

const ROLE_STYLES: Record<Role, RoleStyle> = {
  PM: {
    label: "PM · Product Manager",
    badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-700",
    avatarBgClass: "bg-indigo-100 text-indigo-700",
  },
  BA: {
    label: "BA · Business Analyst",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    avatarBgClass: "bg-emerald-100 text-emerald-700",
  },
  FE: {
    label: "FE · Frontend Engineer",
    badgeClass: "border-cyan-200 bg-cyan-50 text-cyan-700",
    avatarBgClass: "bg-cyan-100 text-cyan-700",
  },
  BE: {
    label: "BE · Backend Engineer",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    avatarBgClass: "bg-amber-100 text-amber-800",
  },
};

export function getRoleStyle(role: Role): RoleStyle {
  return ROLE_STYLES[role];
}

export function RoleBadge({ role }: { role: Role }) {
  const style = getRoleStyle(role);
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badgeClass}`}
    >
      {role}
    </span>
  );
}
