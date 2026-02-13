"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import { useStrategyStore } from "@/app/store/strategyStore";

export default function BasicInfo() {
  const { darkMode } = useTheme();
  const { ui } = useStrategyStore(); // <-- read from UI-friendly store

  return (
    <div
      className={`${
        darkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-[#ffffff] border-[#e5e7eb]"
      } rounded-lg shadow-md overflow-hidden border`}
    >
      <div className="p-6">
        <h3 className={`${darkMode ? "text-white" : "text-black"} text-lg font-bold`}>
          Basic Strategy Information
        </h3>
        <div className="mt-2 h-px w-16 bg-[#f90606]" />
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Strategy Name */}
        <label className="flex flex-col col-span-1 md:col-span-2">
          <p className={`${darkMode ? "text-neutral-300" : "text-neutral-700"} pb-2 text-sm`}>
            Strategy Name
          </p>
          <input
            className={`${
              darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
            } form-input w-full h-12 rounded px-3 border`}
            defaultValue={ui?.strategy_name || ""}
          />
        </label>

        {/* Pair / Symbol */}
        <label className="flex flex-col">
          <p className={`${darkMode ? "text-neutral-300" : "text-neutral-700"} pb-2 text-sm`}>
            Pair / Symbol
          </p>
          <input
            className={`${
              darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
            } form-input w-full h-12 rounded px-3 border`}
            defaultValue={ui?.pair || ""}
          />
        </label>

        {/* Timeframe */}
        <label className="flex flex-col">
          <p className={`${darkMode ? "text-neutral-300" : "text-neutral-700"} pb-2 text-sm`}>
            Timeframe
          </p>
          <input
            className={`${
              darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
            } form-input w-full h-12 rounded px-3 border`}
            defaultValue={ui?.timeframe || ""}
          />
        </label>

        {/* Capital */}
        <label className="flex flex-col col-span-1 md:col-span-2 lg:col-span-4">
          <p className={`${darkMode ? "text-neutral-300" : "text-neutral-700"} pb-2 text-sm`}>
            Capital Allocation ($)
          </p>
          <input
            className={`${
              darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
            } form-input w-full h-12 rounded px-3 border`}
            defaultValue={ui?.capital || ""}
          />
        </label>
      </div>
    </div>
  );
}
