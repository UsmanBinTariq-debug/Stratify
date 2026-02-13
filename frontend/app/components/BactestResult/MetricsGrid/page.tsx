import React from "react";
import { useTheme } from "@/context/theme-context";

const metrics = [
  { label: "Profit Factor", value: "2.45" },
  { label: "Average Win", value: "$212.50", colorLight: "#000000", colorDark: "#FFFFFF" },
  { label: "Average Loss", value: "-$86.75", colorLight: "#f90606", colorDark: "#FF0000" },
  { label: "Total Trades", value: "200" },
  { label: "Avg. Holding Period", value: "3.5 Hours" },
  { label: "Volatility (Ann.)", value: "28.2%" },
  { label: "Sortino Ratio", value: "2.15" },
];

export default function MetricsGrid() {
  const { darkMode } = useTheme();

  const bgColor = darkMode ? "#1a1a1a" : "#FFFFFF";
  const borderColor = darkMode ? "#2d2d2d" : "#E5E7EB";
  const textPrimary = darkMode ? "#FFFFFF" : "#000000";
  const textSecondary = darkMode ? "#D1D5DB" : "#6B7280";

  return (
    <div
      className="flex flex-col gap-4 p-6 rounded-lg border"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
      <p style={{ color: textPrimary }} className="text-lg font-bold">
        Performance Metrics
      </p>

      <div className="flex flex-col gap-4 text-sm">
        {metrics.map((m, i) => (
          <div key={i} className="flex justify-between items-center">
            <span style={{ color: textSecondary }}>{m.label}</span>
            <span
              className="font-bold"
              style={{
                color: m.colorLight && m.colorDark ? (darkMode ? m.colorDark : m.colorLight) : textPrimary,
              }}
            >
              {m.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
