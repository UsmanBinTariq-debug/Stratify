"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import { useRouter } from "next/navigation";

export default function BacktestSidebar() {
  const { darkMode } = useTheme();
  const router = useRouter();

  function handleRunBacktest() {
    // Later you can pass form values here if needed
    router.push("/BacktestResultsPage");
  }
  function gotosentimentanalysis() {
    // Later you can pass form values here if needed
    router.push("/SentimentAnalysis");
  }
  return (
    <div
      className={`
        rounded-xl p-6 
        ${
          darkMode
            ? "bg-[#1a1a1a] border border-[#2d2d2d]"
            : "bg-white border border-[#e5e7eb]"
        }
      `}
    >
      <form className="flex flex-col gap-6">
        {/* Select Strategy */}
        <label className="flex flex-col">
          <p
            className={`pb-2 text-base font-medium ${
              darkMode ? "text-neutral-300" : "text-neutral-600"
            }`}
          >
            Select Strategy
          </p>
          <select
            className={`
              w-full rounded-lg h-12 px-3
              ${
                darkMode
                  ? "bg-[black] text-white border border-[#2d2d2d]"
                  : "bg-[#f8f5f5] text-black border border-[#e5e7eb]"
              }
            `}
          >
            <option>Momentum Crossover</option>
            <option>Mean Reversion</option>
            <option>RSI Divergence</option>
          </select>
        </label>

        {/* Symbol */}
        <label className="flex flex-col">
          <p
            className={`pb-2 text-base font-medium ${
              darkMode ? "text-neutral-300" : "text-neutral-600"
            }`}
          >
            Symbol
          </p>

          <div className="relative flex items-stretch">
            <input
              placeholder="BTC/USDT"
              defaultValue="BTC/USDT"
              className={`
                flex-1 rounded-l-lg h-12 px-3 border-r-0
                ${
                  darkMode
                    ? "bg-black text-white border border-[#2d2d2d]"
                    : "bg-[#f8f5f5] text-black border border-[#e5e7eb]"
                }
              `}
            />

            <div
              className={`
                flex items-center justify-center rounded-r-lg px-3 border-l-0
                ${
                  darkMode
                    ? "bg-[#F90606] border border-[#2d2d2d]"
                    : "bg-[#f8f5f5] border border-[#e5e7eb]"
                }
              `}
            >
              <span
                className={`${
                  darkMode ? "text-white" : "text-neutral-500"
                } material-symbols-outlined`}
              >
                search
              </span>
            </div>
          </div>
        </label>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          {["Start Date", "End Date"].map((label, i) => (
            <label key={i} className="flex flex-col">
              <p
                className={`pb-2 text-base font-medium ${
                  darkMode ? "text-neutral-300" : "text-neutral-600"
                }`}
              >
                {label}
              </p>
              <input
                type="date"
                defaultValue={i === 0 ? "2023-01-01" : "2023-12-31"}
                className={`
                  w-full rounded-lg h-12 px-3
                  ${
                    darkMode
                      ? "bg-[black] text-white border border-[#2d2d2d]"
                      : "bg-[#f8f5f5] text-black border border-[#e5e7eb]"
                  }
                `}
              />
            </label>
          ))}
        </div>

        {/* Initial Capital */}
        <label className="flex flex-col">
          <p
            className={`pb-2 text-base font-medium ${
              darkMode ? "text-neutral-300" : "text-neutral-600"
            }`}
          >
            Initial Capital
          </p>
          <div className="relative">
            <span
              className={`absolute left-3 top-3 ${
                darkMode ? "text-neutral-400" : "text-neutral-500"
              }`}
            >
              $
            </span>
            <input
              type="number"
              defaultValue={10000}
              className={`
                w-full rounded-lg h-12 pl-7 px-3
                ${
                  darkMode
                    ? "bg-[black] text-white border border-[#2d2d2d]"
                    : "bg-[#f8f5f5] text-black border border-[#e5e7eb]"
                }
              `}
            />
          </div>
        </label>

        {/* Buttons */}
        <div className="flex flex-col gap-4 mt-2">
          {/* Run Backtest Button */}
          <button
            type="button"
            onClick={handleRunBacktest}
            className="
              w-full flex items-center justify-center gap-2 rounded-lg h-12 
              bg-red-600 text-white font-bold hover:bg-red-700
            "
          >
            <span className="material-symbols-outlined">play_arrow</span>
            Run Backtest
          </button>

          {/* Sentiment Analysis */}
          <button
            type="button"
            className={`
              w-full flex items-center justify-center gap-2 rounded-lg h-12 border 
              ${
                darkMode
                  ? "bg-[#1a1a1a] border-[#2d2d2d] text-white hover:bg-white/10"
                  : "bg-white border-[#e5e7eb] text-black hover:bg-black/5"
              }
            `}
            onClick={gotosentimentanalysis}
          >
            <span className="material-symbols-outlined">
              sentiment_satisfied
            </span>
            Sentiment Analysis
          </button>
        </div>
      </form>
    </div>
  );
}
