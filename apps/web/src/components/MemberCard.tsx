"use client";

import { useState } from "react";
import type { MemberSummary } from "@team-showcase/contracts";
import { ArrowUpRight } from "lucide-react";
import { getRoleStyle, RoleBadge } from "./RoleBadge";

interface MemberAvatarProps {
  src: string;
  fullName: string;
  role: MemberSummary["role"];
  sizeClass?: string;
}

export function MemberAvatar({
  src,
  fullName,
  role,
  sizeClass = "h-16 w-16",
}: MemberAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const style = getRoleStyle(role);
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  if (imgFailed) {
    return (
      <div
        role="img"
        aria-label={`Ảnh đại diện của ${fullName}`}
        className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${style.avatarBgClass}`}
      >
        {initials || role}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Ảnh đại diện của ${fullName}`}
      onError={() => setImgFailed(true)}
      className={`${sizeClass} shrink-0 rounded-2xl border border-slate-200/70 bg-slate-100 object-cover`}
    />
  );
}

interface MemberCardProps {
  member: MemberSummary;
  onSelect: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article
      data-testid={`member-card-${member.role}`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <MemberAvatar src={member.avatarUrl} fullName={member.fullName} role={member.role} />
          <RoleBadge role={member.role} />
        </div>

        <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
          {member.fullName}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-indigo-700">{member.title}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.shortBio}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Kỹ năng của ${member.fullName}`}>
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onSelect(member.id)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span>Xem chi tiết</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
