"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bus, RotateCcw, ShieldAlert, UserCheck, Users, Zap } from "lucide-react";

interface SimLog {
  id: string;
  time: string;
  text: string;
  tone: "ok" | "wait" | "info";
}

export function ConcurrencyDemo() {
  const capacity = 30;
  const [confirmedCount, setConfirmedCount] = useState(29);
  const [studentA, setStudentA] = useState<"idle" | "confirmed" | "cancelled">("idle");
  const [studentB, setStudentB] = useState<"idle" | "waitlist" | "confirmed">("idle");
  const [logs, setLogs] = useState<SimLog[]>([
    {
      id: "init",
      time: "07:00:00",
      text: "Chuyến FBUS-01 (Sức chứa 30) đang còn 1 ghế cuối (#30).",
      tone: "info",
    },
  ]);

  const handleRaceLastSeat = () => {
    if (studentA === "confirmed" || studentB !== "idle") return;
    setConfirmedCount(30);
    setStudentA("confirmed");
    setStudentB("waitlist");
    setLogs((prev) => [
      {
        id: `race-${Date.now()}-2`,
        time: "07:05:12.004",
        text: "SV B (SE203102) nhận Lock sau → Đưa vào Hàng chờ #1 (0 overbooking).",
        tone: "wait",
      },
      {
        id: `race-${Date.now()}-1`,
        time: "07:05:12.001",
        text: "SV A (SE201562) giữ SELECT ... FOR UPDATE trước → Xác nhận Ghế #30.",
        tone: "ok",
      },
      ...prev,
    ]);
  };

  const handleCancelAndPromote = () => {
    if (studentA !== "confirmed" || studentB !== "waitlist") return;
    setStudentA("cancelled");
    setStudentB("confirmed");
    setConfirmedCount(30);
    setLogs((prev) => [
      {
        id: `promo-${Date.now()}`,
        time: "07:12:40.118",
        text: "SV A hủy chỗ → Transaction tự động đôn SV B từ Hàng chờ #1 lên Đã có chỗ!",
        tone: "ok",
      },
      ...prev,
    ]);
  };

  const handleReset = () => {
    setConfirmedCount(29);
    setStudentA("idle");
    setStudentB("idle");
    setLogs([
      {
        id: "reset",
        time: "07:00:00",
        text: "Đã reset mô phỏng: Chuyến FBUS-01 còn 1 ghế cuối (#30).",
        tone: "info",
      },
    ]);
  };

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Annotation callout top-right */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white">
            <Bus className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Mô phỏng ghế cuối · FBUS-01
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              07:30 · Cổng A → Khu CNC
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 font-mono text-xs font-semibold text-orange-700">
            {confirmedCount}/{capacity} chỗ
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600">
            Chờ: {studentB === "waitlist" ? 1 : 0}
          </span>
        </div>
      </div>

      {/* Seat bar */}
      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>Trạng thái lấp đầy (Lock-safe)</span>
          <span>Còn trống: {capacity - confirmedCount}</span>
        </div>
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: capacity }).map((_, i) => {
            const occupied = i < confirmedCount;
            const isLastSeat = i === capacity - 1;
            return (
              <motion.div
                key={i}
                layout
                className={`h-2.5 rounded-xs transition-colors ${
                  occupied
                    ? isLastSeat
                      ? "bg-orange-500"
                      : "bg-slate-800"
                    : "bg-slate-200"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Two racing students */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-slate-700">
              SV A · SE201562
            </span>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                studentA === "confirmed"
                  ? "bg-emerald-100 text-emerald-800"
                  : studentA === "cancelled"
                  ? "bg-slate-200 text-slate-600"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              {studentA === "confirmed"
                ? "Đã có chỗ (#30)"
                : studentA === "cancelled"
                ? "Đã hủy"
                : "Sẵn sàng đặt"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Request #1 đến DB trước 3ms
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-slate-700">
              SV B · SE203102
            </span>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                studentB === "confirmed"
                  ? "bg-emerald-100 text-emerald-800"
                  : studentB === "waitlist"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              {studentB === "confirmed"
                ? "Đã có chỗ (Đôn #1)"
                : studentB === "waitlist"
                ? "Đang chờ (#1)"
                : "Sẵn sàng đặt"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Request #2 cùng thời điểm
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleRaceLastSeat}
          disabled={studentA !== "idle"}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>1. Bắn 2 request đặt ghế cuối</span>
        </button>

        <button
          type="button"
          onClick={handleCancelAndPromote}
          disabled={studentA !== "confirmed"}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <UserCheck className="h-3.5 w-3.5" />
          <span>2. SV A hủy → Đôn #1</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Live trace */}
      <div className="mt-4 rounded-xl bg-slate-950 p-3 font-mono text-[11px] text-slate-300">
        <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400">
          <span>Transaction Trace</span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <ShieldAlert className="h-3 w-3" /> ACID Safe
          </span>
        </div>
        <div className="max-h-24 space-y-1 overflow-y-auto">
          <AnimatePresence initial={false}>
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2"
              >
                <span className="shrink-0 text-slate-500">[{log.time}]</span>
                <span
                  className={
                    log.tone === "ok"
                      ? "text-emerald-400"
                      : log.tone === "wait"
                      ? "text-amber-300"
                      : "text-slate-300"
                  }
                >
                  {log.text}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle floating annotation pill */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5 text-orange-500" />
          Thử bấm theo thứ tự 1 → 2 để xem luồng thực tế
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-slate-700">
          FIFO <ArrowRight className="h-3 w-3" /> 0% Overbook
        </span>
      </div>
    </div>
  );
}
