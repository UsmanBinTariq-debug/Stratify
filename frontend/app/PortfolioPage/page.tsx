"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import PortfolioCard from "@/app/components/portfolio/PortfolioCard/page";

export default function PortfolioPage() {
  const { darkMode } = useTheme();

  const portfolios = [
    {
      title: "Aggressive Growth",
      subtitle: "High-risk, high-reward strategies",
      totalValue: "$12,450.30",
      change24h: "+5.2%",
      allTimeReturn: "+24.5%",
      strategies: [
        { name: "BTC Momentum Scalper", type: "Strategy", allocation: "60%", icon: "candlestick_chart" },
        { name: "ETH/SOL Pair Trader", type: "Strategy", allocation: "40%", icon: "swap_horiz" },
      ],
    },
    {
      title: "Long-Term Hodl",
      subtitle: "Stable, long-term holdings",
      totalValue: "$25,812.99",
      change24h: "-1.8%",
      allTimeReturn: "+88.1%",
      strategies: [
        { name: "Blue Chip Index", type: "Strategy", allocation: "80%", icon: "monitoring" },
        { name: "DeFi Yield Farmer", type: "Strategy", allocation: "20%", icon: "trending_up" },
      ],
    },
  ];

  return (
    <main className={`flex-1 px-4 sm:px-8 md:px-10 py-10 ${darkMode ? "bg-black" : "bg-[#F8F5F5]"}`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div className="flex flex-col gap-1">
            <p className={`text-3xl font-bold leading-tight tracking-[-0.033em] ${darkMode?"text-white":"text-black"}`}>
              My Portfolios
            </p>
            <p className="text-base font-normal leading-normal text-gray-400">
              Manage your crypto portfolios and track their performance.
            </p>
          </div>
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-[#FF0000] text-white text-sm font-bold leading-normal tracking-[0.015em] gap-2 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-lg">add_circle</span>
            <span className="truncate ">Create New Portfolio</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {portfolios.map((p, i) => (
            <PortfolioCard key={i} portfolio={p} />
          ))}
        </div>
      </div>
    </main>
  );
}
