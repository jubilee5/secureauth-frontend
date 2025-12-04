// src/components/StatCard.tsx
import React from "react";

export function StatCard({ title, value, subtitle, bgClass = "bg-white" }: { title: string; value: React.ReactNode; subtitle?: string; bgClass?: string; }) {
  return (
    <div className={`rounded-xl p-6 ${bgClass}`}>
      <div className="flex items-start justify-between">
        <div className="text-sm text-slate-600 font-semibold">{title}</div>
      </div>

      <div className="mt-4">
        <div className="text-2xl font-extrabold text-slate-900">{value}</div>
        {subtitle && <div className="text-xs text-slate-500 mt-1">{subtitle}</div>}
      </div>
    </div>
  );
}
