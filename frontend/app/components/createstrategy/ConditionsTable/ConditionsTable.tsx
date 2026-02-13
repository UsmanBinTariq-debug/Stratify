"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import { useStrategyStore } from "@/app/store/strategyStore";

interface ConditionRow {
  indicator: string | null;
  operator: string | null;
  value: string | number | null;
  action: string | null;
}

export default function ConditionsTable() {
  const { darkMode } = useTheme();
  const { parsed } = useStrategyStore();

  // Map parsed.generated_rules into ConditionRow[]
  const rows: ConditionRow[] = parsed
    ? [
        {
          indicator: parsed.generated_rules?.indicator ?? null,
          operator: null,
          value: parsed.generated_rules?.buy ?? null,
          action: "buy",
        },
        {
          indicator: parsed.generated_rules?.indicator ?? null,
          operator: null,
          value: parsed.generated_rules?.sell ?? null,
          action: "sell",
        },
        {
          indicator: "stop_loss",
          operator: null,
          value: parsed.generated_rules?.stop_loss ?? null,
          action: "stop_loss",
        },
        {
          indicator: "take_profit",
          operator: null,
          value: parsed.generated_rules?.take_profit ?? null,
          action: "take_profit",
        },
      ]
    : [];

  return (
    <div
      className={`${
        darkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-[#ffffff] border-[#e5e7eb]"
      } rounded-lg p-6 border`}
    >
      <div className="mb-4">
        <h3 className={`${darkMode ? "text-white" : "text-black"} text-lg font-bold`}>
          Auto-Filled Conditions
        </h3>
        <div className="mt-2 h-px w-16 bg-[#f90606]" />
      </div>

      <div className="overflow-x-auto">
        <table className={`${darkMode ? "text-white" : "text-black"} w-full text-left`}>
          <thead>
            <tr
              className={`${
                darkMode ? "text-neutral-300 border-[#2d2d2d]" : "text-neutral-600 border-[#e5e7eb]"
              } border-b`}
            >
              <th className="py-3 px-4 text-sm font-semibold">Indicator</th>
              <th className="py-3 px-4 text-sm font-semibold">Value</th>
              <th className="py-3 px-4 text-sm font-semibold">Action</th>
              <th className="py-3 px-4 w-12"></th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r: ConditionRow, i: number) => (
              <tr
                key={i}
                className={`${darkMode ? "border-[#2d2d2d]" : "border-[#e5e7eb]"} border-b`}
              >
                <td className="py-4 px-4">
                  <input
                    className={`${
                      darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
                    } form-input w-full rounded px-2 py-1 border`}
                    defaultValue={r.indicator || ""}
                  />
                </td>

                

                <td className="py-4 px-4">
                  <input
                    className={`${
                      darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
                    } form-input w-full rounded px-2 py-1 border`}
                    defaultValue={r.value ?? ""}
                  />
                </td>

                <td className="py-4 px-4">
                  <input
                    className={`${
                      darkMode ? "bg-[#230f0f] text-white border-[#2d2d2d]" : "bg-[#f8f5f5] text-black border-[#e5e7eb]"
                    } form-input w-full rounded px-2 py-1 border`}
                    defaultValue={r.action ?? ""}
                  />
                </td>

                <td className="py-4 px-4 text-center">
                  <button
                    className={`${
                      darkMode ? "text-white hover:text-red-400" : "text-[#f90606] hover:text-red-700"
                    }`}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex justify-start">
        <button className="flex items-center gap-2 rounded-lg bg-[#f90606]/10 text-[#f90606] px-4 py-2 text-sm font-bold hover:bg-[#f90606]/20">
          <span className="material-symbols-outlined text-xl">add_circle</span>
          Add Condition
        </button>
      </div>
    </div>
  );
}
