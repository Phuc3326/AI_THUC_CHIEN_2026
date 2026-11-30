"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface SimLog {
  id: string;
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
      text: "Chuyến 07:30 (30 ghế) hiện đang còn duy nhất 1 ghế cuối.",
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
        text: "Sinh viên B đặt sau → Tự động vào Hàng chờ #1.",
        tone: "wait",
      },
      {
        id: `race-${Date.now()}-1`,
        text: "Sinh viên A giữ ghế cuối trước → Xác nhận Đã có chỗ (#30).",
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
        text: "Sinh viên A hủy vé → Sinh viên B (#1) được tự động chuyển lên Đã có chỗ.",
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
        text: "Chuyến 07:30 (30 ghế) hiện đang còn duy nhất 1 ghế cuối.",
        tone: "info",
      },
    ]);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div>
          <p className="text-sm font-bold text-slate-900">
            Mô phỏng trực quan: Xử lý ghế cuối & Hàng chờ
          </p>
          <p className="text-xs text-slate-500">Chuyến 07:30 · Cổng chính → Khu công nghệ cao</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-orange-700">
            {confirmedCount}/{capacity} chỗ
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600">
            Đang chờ: {studentB === "waitlist" ? 1 : 0}
          </span>
        </div>
      </div>

      {/* Seat bar */}
      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
          <span>Sơ đồ 30 ghế trên xe</span>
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

      {/* Two students */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">Sinh viên A</span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                studentA === "confirmed"
                  ? "bg-emerald-100 text-emerald-800"
                  : studentA === "cancelled"
                  ? "bg-slate-200 text-slate-600"
                  : "border border-slate-200 bg-white text-slate-500"
              }`}
            >
              {studentA === "confirmed"
                ? "Đã có chỗ"
                : studentA === "cancelled"
                ? "Đã hủy"
                : "Chưa đặt"}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Bấm đặt ghế cuối trước</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">Sinh viên B</span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                studentB === "confirmed"
                  ? "bg-emerald-100 text-emerald-800"
                  : studentB === "waitlist"
                  ? "bg-amber-100 text-amber-800"
                  : "border border-slate-200 bg-white text-slate-500"
              }`}
            >
              {studentB === "confirmed"
                ? "Đã có chỗ"
                : studentB === "waitlist"
                ? "Đang chờ (#1)"
                : "Chưa đặt"}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Bấm đặt cùng lúc</p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleRaceLastSeat}
          disabled={studentA !== "idle"}
          className="min-h-[38px] rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          1. Đặt ghế cuối cùng lúc
        </button>

        <button
          type="button"
          onClick={handleCancelAndPromote}
          disabled={studentA !== "confirmed"}
          className="min-h-[38px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          2. SV A hủy → Đôn #1
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[38px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Làm lại
        </button>
      </div>

      {/* Simple log */}
      <div className="mt-4 space-y-1.5 rounded-xl bg-slate-900 p-3.5 text-xs text-slate-200">
        <AnimatePresence initial={false}>
          {logs.slice(0, 3).map((log) => (
            <motion.p
              key={log.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className={
                log.tone === "ok"
                  ? "text-emerald-400"
                  : log.tone === "wait"
                  ? "text-amber-300"
                  : "text-slate-300"
              }
            >
              • {log.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
