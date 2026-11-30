"use client";

import type { RoleFilter } from "@team-showcase/contracts";

interface FilterOption {
  value: RoleFilter;
  label: string;
}

const FILTER_OPTIONS: readonly FilterOption[] = [
  { value: "ALL", label: "All" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];

interface RoleFilterBarProps {
  activeRole: RoleFilter;
  onSelectRole: (role: RoleFilter) => void;
  disabled?: boolean;
}

export function RoleFilterBar({
  activeRole,
  onSelectRole,
  disabled = false,
}: RoleFilterBarProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="flex flex-wrap items-center gap-2"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeRole === option.value;
        return (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            onClick={() => onSelectRole(option.value)}
            className={`inline-flex min-h-[44px] min-w-[48px] items-center justify-center rounded-xl border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 ${
              isActive
                ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
