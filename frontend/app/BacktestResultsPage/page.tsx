"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import Breadcrumbs from "@/app/components/BactestResult/Breadcrumbs/page";
import PageHeading from "@/app/components/BactestResult/PageHeading/page";
import StatsGrid from "@/app/components/BactestResult/StatsGrid/page";
import ChartsAndMetrics from "@/app/components/BactestResult/ChartsAndMetrics/page";
import ExecutedSignalsTable from "@/app/components/BactestResult/ExecutedSignalsTable/page";

export default function BacktestResultsPage() {
  const { darkMode } = useTheme();

  return (
    <main
      className={`flex-1 p-8 overflow-y-auto ${
        darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <Breadcrumbs />
        <PageHeading />
        <StatsGrid />
        <ChartsAndMetrics />
        <ExecutedSignalsTable />
      </div>
    </main>
  );
}
