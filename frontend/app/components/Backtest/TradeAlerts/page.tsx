"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function TradeAlerts({ alerts }: any) {
  const { darkMode } = useTheme();

  return (
    <div
      className={`rounded-xl border p-6 ${
        darkMode
          ? "border-white/20 bg-[#1a1a1a] text-gray-200"
          : "border-[#F8F5F5] border-b border-solid border-2"
      }`}
    >
      <h3 className="mb-4 text-lg font-bold">Trade Alerts</h3>

      <div className="max-h-48 overflow-y-auto space-y-3 pr-2 text-sm">
        {alerts.map((a: any, i: number) => (
          <div key={i} className="flex items-start gap-3">
            <span
              className={`material-symbols-outlined mt-0.5 text-base ${
                a.type === "buy" ? "text-green-500" : "text-red-500"
              }`}
            >
              {a.type === "buy" ? "arrow_upward" : "arrow_downward"}
            </span>

            <div>
              <p
                className={`font-semibold ${
                  a.type === "buy" ? "text-green-500" : "text-red-500"
                }`}
              >
                {a.text}
              </p>
              <p
                className={`text-xs ${
                  darkMode ? "text-gray-400" : "text-text-secondary-dark"
                }`}
              >
                {a.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
