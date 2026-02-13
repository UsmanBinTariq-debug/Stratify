import React from "react";
import { useTheme } from "@/context/theme-context"; // assume you have a theme provider

const MyStrategies = () => {
  const { darkMode } = useTheme();
  const strategies = [
  {
    name: "BTC Momentum Cross",
    type: "Momentum",
    status: "Active",
    lastBacktest: "2h ago",
    performance: "High",
    action: "Manage",
  },
  {
    name: "ETH RSI Divergence",
    type: "Mean Reversion",
    status: "Backtesting",
    lastBacktest: "1d ago",
    performance: "Medium",
    action: "View",
  },
  {
    name: "SOL Breakout",
    type: "Breakout",
    status: "Inactive",
    lastBacktest: "5d ago",
    performance: "N/A",
    action: "Run",
  },
];

const getStatusStyles = (status:string) => {
  switch (status) {
    case "Backtesting":
      return "bg-[#462D16] text-[#FDE047]";
    case "Inactive":
      return "bg-[#292E36] text-[#BDC1C7]";
    case "Active":
    default:
      return "bg-green-900/50 text-green-300";
  }
};

const getActionStyles = (action:string) => {
  if (action === "Manage") return "bg-[#f90606] text-white hover:opacity-60 rounded-md";
  if (action === "View" || action === "Run") return "bg-[#484848] text-white hover:opacity-50 rounded-md";
  return "";
};

  return (
    <div className={`rounded-xl shadow-lg p-6 border ${darkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-[#ffffff] border-[#e5e7eb]"}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`${darkMode ? "text-white" : "text-gray-900"} text-xl font-bold`}>My Strategies</h2>
        <button className="flex items-center gap-2 text-sm font-medium text-[#f90606] hover:opacity-80 transition-opacity">
          View All <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
      <div className="overflow-x-auto">
         <table className="w-full text-left">
      <thead className="border-b border-border-dark">
        <tr>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Strategy Name</th>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Type</th>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Last Backtest</th>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Performance</th>
          <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border-dark">
        {strategies.map((strategy, idx) => (
          <tr key={idx}>
            <td className={`${darkMode ? "text-white" : "text-gray-900"} px-4 py-4 text-sm font-medium`}>
              {strategy.name}
            </td>
            <td className={`${darkMode ? "text-gray-300" : "text-gray-600"} px-4 py-4 text-sm`}>
              {strategy.type}
            </td>
            <td className="px-4 py-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(strategy.status)}`}>
                {strategy.status}
              </span>
            </td>
            <td className={`${darkMode ? "text-gray-300" : "text-gray-600"} px-10 py-4 text-sm`}>
              {strategy.lastBacktest}
            </td>
            <td className="px-4 py-4">
             <span
  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
    ${strategy.performance === "High" ? "bg-[#471616] text-[#f90606]" : ""}
    ${strategy.performance === "Medium" ? `${darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-200 text-gray-900"}` : ""}
    ${strategy.performance === "N/A" ? `${darkMode ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}` : ""}`}
>
  {strategy.performance}
</span>

            </td>
            <td className="px-4 py-4 text-right">
              <button className={`text-xs font-bold px-3 py-1.5 ${getActionStyles(strategy.action)} transition-opacity`}>
                {strategy.action}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
      </div>
    </div>
  );
};

export default MyStrategies;
