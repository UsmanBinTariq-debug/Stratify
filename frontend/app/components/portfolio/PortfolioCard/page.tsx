"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import StrategyRow from "@/app/components/portfolio/StrategyRow/page";

export default function PortfolioCard({ portfolio }: any) {
  const { darkMode } = useTheme();

  return (
    <div className={`flex flex-col gap-6 rounded-xl hover:shadow-2xl hover:cursor-pointer p-6 border ${darkMode ? "bg-gray-900/50 border-white/10" : "bg-white border-gray-200"}`}>
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-4">
        <div className="flex-grow">
          <p className={`text-xl font-bold leading-tight tracking-[-0.015em] ${darkMode ? "text-white" : "text-black"}`}>
            {portfolio.title}
          </p>
          <p className="text-sm font-normal mt-1 text-gray-400">{portfolio.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex min-w-[84px] max-w-[480px] items-center justify-center h-9 px-4 rounded-lg bg-[#F90606] text-white text-sm font-medium gap-2 hover:opacity-70 transition-colors">
            <span className="material-symbols-outlined text-base">add</span>
            <span className="truncate ">Add Strategy</span>
          </button>
          <button className={`flex items-center justify-center rounded-lg h-9 w-9 ${darkMode ? "bg-gray-800 hover:bg-gray-700 text-white" : "bg-gray-200 hover:bg-gray-300 text-black"}  transition-colors`}>
            <span className="material-symbols-outlined text-xl">more_vert</span>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap gap-6 border-t border-b border-white/10 py-6 ">
        <div className="flex-1 min-w-[150px]">
          <p className="text-sm text-gray-400 mb-1">Total Value</p>
          <p className={`text-2xl font-bold ${darkMode ? "text-white" : "text-black"}`}>{portfolio.totalValue}</p>
        </div>
        <div className="flex-1 min-w-[120px]">
          <p className="text-sm text-gray-400 mb-1">24h Change</p>
          <p className={`text-2xl font-bold ${portfolio.change24h.startsWith("+") ? "text-green-500" : "text-red-500"}`}>{portfolio.change24h}</p>
        </div>
        <div className="flex-1 min-w-[120px]">
          <p className="text-sm text-gray-400 mb-1">All-Time Return</p>
          <p className="text-2xl font-bold text-green-500">{portfolio.allTimeReturn}</p>
        </div>
      </div>

      {/* Strategy Allocation */}
      <div>
        <h3 className={`text-base font-bold mb-4 ${darkMode ? "text-white" : "text-black"}`}>Strategy Allocation</h3>
        <div className="space-y-3">
          {portfolio.strategies.map((s: any, i: number) => (
            <StrategyRow key={i} strategy={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
