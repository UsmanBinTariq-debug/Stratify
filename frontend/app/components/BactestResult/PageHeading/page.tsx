import React from "react";
import { useTheme } from "@/context/theme-context";

export default function PageHeading() {
  const { darkMode } = useTheme();

  return (
    <div className="flex flex-wrap justify-between items-center gap-4">
      {/* Title and Description */}
      <div className="flex flex-col gap-2">
        <p
          className="text-4xl font-black tracking-[-0.033em]"
          style={{ color: darkMode ? "#FFFFFF" : "#000000" }}
        >
          Backtest Results: ETH Momentum Scalp
        </p>
        <p
          className="text-base font-normal"
          style={{ color: darkMode ? "#D1D5DB" : "#4B5563" }}
        >
          A comprehensive analysis of your strategy's performance.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          className="flex items-center justify-center h-10 px-4 rounded-lg text-sm font-bold"
          style={{
            backgroundColor: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            color: darkMode ? "#FFFFFF" : "#000000",
          }}
        >
          Export Results
        </button>
        <button
          className="flex items-center justify-center h-10 px-4 rounded-lg text-sm font-bold text-white"
          style={{
            backgroundColor: "#f90606",
          }}
        >
          Run New Backtest
        </button>
      </div>
    </div>
  );
}
