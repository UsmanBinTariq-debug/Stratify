// components/DashboardCards.tsx
"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

const DashboardCards: React.FC = () => {
  const { darkMode } = useTheme();

  return (
    <div className={`${darkMode ? "bg-[#230f0f]" : "bg-[#f8f5f5]"} space-y-8 py-6`}>
      {/* Dashboard Header */}
      <h1 className={`${darkMode ? "text-white" : "text-gray-900"} text-4xl font-black leading-tight tracking-[-0.033em] font-display`}>
        Dashboard Overview
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Portfolio Summary Card */}
        <div className={`${darkMode ? "bg-[#1a1a1a] border border-[#2d2d2d] text-white" : "bg-[#ffffff] border border-[#e5e7eb] text-gray-900"} md:col-span-2 xl:col-span-1 rounded-xl shadow-lg p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Portfolio Summary</h3>
              <span className="material-symbols-outlined text-gray-400">account_balance_wallet</span>
            </div>
            <p className="text-4xl font-bold tracking-tighter mb-1">$25,483.12</p>
            <p className="text-sm text-gray-400">Total Portfolio Value</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            <div>
              <p className="text-gray-400">Total Strategies</p>
              <p className="font-bold text-lg">12</p>
            </div>
            <div>
              <p className="text-gray-400">Today's P/L</p>
              <p className="font-bold text-lg text-[#f90606]">+$312.50</p>
            </div>
            <div>
              <p className="text-gray-400">Win Rate</p>
              <p className="font-bold text-lg">68%</p>
            </div>
          </div>
        </div>

        {/* Total Strategies Created */}
        <div className={`${darkMode ? "bg-[#1a1a1a] border border-[#2d2d2d] text-white" : "bg-[#ffffff] border border-[#e5e7eb] text-gray-900"} rounded-xl shadow-sm p-6 relative overflow-hidden`}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Strategies Created</p>
              <p className="text-3xl font-bold">{42}</p>
            </div>
            <span className="material-symbols-outlined text-[#f90606] text-3xl">psychology</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#f90606]/20">
            <div className="h-1 bg-[#f90606] w-3/4"></div>
          </div>
        </div>

        {/* Backtests Run */}
        <div className={`${darkMode ? "bg-[#1a1a1a] border border-[#2d2d2d] text-white" : "bg-[#ffffff] border border-[#e5e7eb] text-gray-900"} rounded-xl shadow-sm p-6 relative overflow-hidden`}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-400">Backtests Run</p>
              <p className="text-3xl font-bold">{1204}</p>
            </div>
            <span className="material-symbols-outlined text-[#f90606] text-3xl">query_stats</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#f90606]/20">
            <div className="h-1 bg-[#f90606] w-1/2"></div>
          </div>
        </div>

        {/* Success Rate */}
        <div className={`${darkMode ? "bg-[#1a1a1a] border border-[#2d2d2d] text-white" : "bg-[#ffffff] border border-[#e5e7eb] text-gray-900"} rounded-xl shadow-sm p-6 relative overflow-hidden`}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-400">Success Rate</p>
              <p className="text-3xl font-bold">72%</p>
            </div>
            <span className="material-symbols-outlined text-[#f90606] text-3xl">verified</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#f90606]/20">
            <div className="h-1 bg-[#f90606] w-[72%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
