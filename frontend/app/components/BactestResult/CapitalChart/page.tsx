import React from "react";
import { useTheme } from "@/context/theme-context";

export default function CapitalChart() {
  const { darkMode } = useTheme();

  const bgColor = darkMode ? "#1a1a1a" : "#FFFFFF";
  const borderColor = darkMode ? "#2d2d2d" : "#E5E7EB";
  const textPrimary = darkMode ? "#FFFFFF" : "#000000";
  const textSecondary = darkMode ? "#D1D5DB" : "#6B7280";

  return (
    <div
      className="lg:col-span-2 flex flex-col gap-4 p-6 rounded-lg border"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
      <p className="text-lg font-bold" style={{ color: textPrimary }}>
        Capital Growth Over Time
      </p>

      <div className="flex min-h-[300px] flex-1 flex-col justify-end">
        {/* Your SVG */}
        <svg viewBox="0 0 500 200" width="100%" height="100%">
          <path
            d="M0 170 C50 120, 150 80, 200 100 C250 120, 350 60, 400 90 C450 120, 500 80, 500 80"
            stroke={darkMode ? "#FFFFFF" : "#000000"}
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M0 170 C50 130, 150 90, 200 110 C250 130, 350 70, 400 100 C450 130, 500 90, 500 90"
            stroke={darkMode ? "#FF0000" : "#f90606"}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>
      </div>

      <div
        className="flex justify-between text-sm pt-2 border-t"
        style={{ borderColor: borderColor, color: textSecondary }}
      >
        <span>Jan '23</span>
        <span>Mar '23</span>
        <span>May '23</span>
        <span>Jul '23</span>
        <span>Sep '23</span>
        <span>Nov '23</span>
      </div>
    </div>
  );
}
