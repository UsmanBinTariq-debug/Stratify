"use client";

import React, { useEffect } from "react";
import { useTheme } from "@/context/theme-context";
import { useStrategyStore } from "@/app/store/strategyStore";

import BasicInfo from "@/app/components/createstrategy/editinfo/BasicInfo";
import ConditionsTable from "@/app/components/createstrategy/ConditionsTable/ConditionsTable";
import AdvancedSettings from "@/app/components/createstrategy/AdvancedSettings/AdvancedSettings";

export default function EditStrategyPage() {
  const { darkMode } = useTheme();

  // Get strategy from Zustand store
  const { ui } = useStrategyStore();

  // Optional: log UI strategy for debugging
  useEffect(() => {
    console.log("UI Strategy loaded in store:", ui);
  }, [ui]);

  return (
    <main
      className={`${
        darkMode ? "bg-[#230f0f] text-gray-100" : "bg-[#f8f5f5] text-gray-900"
      } min-h-screen p-6`}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* TITLE */}
        <div className="flex flex-wrap justify-between gap-3 pt-4 items-start">
          <div className="flex flex-col gap-2">
            <p className={`${darkMode ? "text-white" : "text-black"} text-4xl font-black`}>
              Create Strategy: Structured Editor
            </p>

            <p className={`${darkMode ? "text-neutral-400" : "text-neutral-600"} text-base`}>
              Review and refine the conditions for your automated trading strategy.
            </p>
          </div>
        </div>

        {/* COMPONENTS */}
        <BasicInfo />
        <ConditionsTable />
        <AdvancedSettings />

        {/* FOOTER BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-4 py-8">
          <button
            className={`${
              darkMode ? "bg-[#2d2d2d] text-white border-[#2d2d2d]" : "bg-[#F7F7F7] text-black border-[#e5e7eb]"
            } w-full sm:w-auto px-8 py-4 rounded-lg font-bold hover:opacity-90`}
          >
            Reset
          </button>

          <button
            className={`${
              darkMode ? "bg-[#1a1a1a] text-white border border-[#2d2d2d]" : "bg-black text-white border border-white/10"
            } w-full sm:w-auto px-8 py-4 rounded-lg font-bold`}
          >
            Save Strategy
          </button>

          <button className="w-full sm:w-auto px-8 py-4 rounded-lg font-bold bg-[#f90606] text-white hover:bg-[#e30606]">
            Run Backtest
          </button>
        </div>
      </div>
    </main>
  );
}
