"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

interface PerformanceChartProps {
  title: string;
}

export default function PerformanceChart({ title }: PerformanceChartProps) {
  const { darkMode } = useTheme();

  return (
    <div
      className={`rounded-xl border p-6 flex-1 ${
        darkMode
          ? "border-white/20 bg-[#1a1a1a] text-gray-200"
          : "border-[#F8F5F5] border-b border-solid border-2 bg-surface-dark text-text-dark"
      }`}
    >
      <h3 className="mb-4 text-lg font-bold">{title}</h3>

      <div
        className={`flex h-64 lg:h-full items-center justify-center rounded-lg ${
          darkMode
            ? "bg-[#111111] text-gray-400"
            : "bg-[#F8F5F5] text-text-secondary-dark"
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-4xl">show_chart</span>
          <p>Chart data would be displayed here.</p>
        </div>
      </div>
    </div>
  );
}
