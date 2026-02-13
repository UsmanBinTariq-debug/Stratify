import React from "react";
import { useTheme } from "@/context/theme-context"; // assume you have a theme provider

const StrategyPerformance = () => {
  const { darkMode } = useTheme();

  return (
    <div className={`rounded-xl shadow-sm p-6 border ${darkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-[#ffffff] border-[#e5e7eb]"}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <h2 className={`${darkMode ? "text-white" : "text-gray-900"} text-xl font-bold`}>
          Strategy Performance
        </h2>
        <div className="flex items-center gap-4 text-sm mt-2 sm:mt-0">
          <span className="text-[#f90606] font-semibold">Capital Growth</span>
          <span className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>P/L Over Time</span>
        </div>
      </div>
      <div className={`h-64 rounded-lg p-2 ${darkMode ? "bg-[#151515]" : "bg-[#f8f5f5]"}`}>
        <svg className={`${darkMode ? "text-gray-600" : "text-gray-300"} w-full h-full`} fill="none" stroke="currentColor" viewBox="0 0 500 200">
          <g strokeDasharray="2,3" strokeWidth="0.5">
            <line x1="0" x2="500" y1="50" y2="50"></line>
            <line x1="0" x2="500" y1="100" y2="100"></line>
            <line x1="0" x2="500" y1="150" y2="150"></line>
            <line x1="100" x2="100" y1="0" y2="200"></line>
            <line x1="200" x2="200" y1="0" y2="200"></line>
            <line x1="300" x2="300" y1="0" y2="200"></line>
            <line x1="400" x2="400" y1="0" y2="200"></line>
          </g>
          <polyline points="0,150 50,140 100,120 150,130 200,100 250,90 300,95 350,70" strokeWidth="2" className={`${darkMode ? "text-white" : "text-black"}`} />
          <polyline points="350,70 400,85 450,100 500,110" strokeWidth="2" className="text-[#f90606]" />
        </svg>
      </div>
    </div>
  );
};

export default StrategyPerformance;
