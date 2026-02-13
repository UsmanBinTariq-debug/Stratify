import React from "react";
import { useTheme } from "@/context/theme-context";

const stats = [
  { title: "Total Profit/Loss", value: "+$12,450.78", sub: "+34.5%", subColorLight: "#000000", subColorDark: "#FFFFFF" },
  { title: "Max Drawdown", value: "-$2,100.25", sub: "-15.2%", subColorLight: "#f90606", subColorDark: "#f90606" },
  { title: "Win Rate", value: "62.5%", sub: "125 Wins / 75 Losses", subColorLight: "#4B5563", subColorDark: "#D1D5DB" },
  { title: "Sharpe Ratio", value: "1.85", sub: "Excellent risk-adjusted return", subColorLight: "#4B5563", subColorDark: "#D1D5DB" },
];

export default function StatsGrid() {
  const { darkMode } = useTheme();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            backgroundColor: darkMode ? "#1a1a1a" : "#FFFFFF",
            borderColor: darkMode ? "#2d2d2d" : "#E5E7EB",
          }}
          className="flex flex-col gap-2 p-6 rounded-lg border"
        >
          <p
            style={{ color: darkMode ? "#FFFFFF" : "#000000" }}
            className="text-base font-medium"
          >
            {s.title}
          </p>

          <p
            style={{ color: darkMode ? "#FFFFFF" : "#000000" }}
            className="text-3xl font-bold"
          >
            {s.value}
          </p>

          <p
            style={{
              color: darkMode
                ? s.subColorDark || "#D1D5DB"
                : s.subColorLight || "#4B5563",
            }}
            className="text-base font-medium"
          >
            {s.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
