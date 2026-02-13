"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function FilterTabs() {
  const { darkMode } = useTheme();

  const borderColor = darkMode ? "#2d2d2d" : "#e5e7eb";
  const activeBg = darkMode ? "#1f1f1f" : "#f3f4f6";
  const hoverBg = darkMode ? "#2a2a2a" : "#f3f4f6";
  const textPrimary = darkMode ? "#F90606" : "#000000";
  const textSecondary = darkMode ? "#a3a3a3" : "#6b7280";

  const tabs = [
    { label: "Hot", icon: "local_fire_department", active: true },
    { label: "New", icon: "new_releases", active: false },
    { label: "Top", icon: "trending_up", active: false },
  ];

  return (
    <div
      className="flex gap-2 pb-4 border-b"
      style={{ borderColor: borderColor }}
    >
      {tabs.map((tab, idx) => (
        <button
          key={idx}
          className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-md px-4 text-sm font-medium transition-colors"
          style={{
            backgroundColor: tab.active ? activeBg : "transparent",
          }}
          onMouseEnter={(e) => {
            if (!tab.active) e.currentTarget.style.backgroundColor = hoverBg;
          }}
          onMouseLeave={(e) => {
            if (!tab.active)
              e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          {/* ICON — Red only when active */}
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: 18,
              color: tab.active
                ? "#F90606" // Red for active
                : darkMode
                ? "#A3A3A3" // Inactive in dark mode
                : "#6B7280", // Inactive in light mode
            }}
          >
            {tab.icon}
          </span>

          {/* TEXT — ONLY white for dark mode, black for light mode */}
          <span style={{ color: darkMode ? "#FFFFFF" : "#000000" }}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
}
