"use client";
import { useTheme } from "@/context/theme-context";
import BacktestSidebar from "@/app/components/Backtest/BacktestSidebar/BacktestSidebar";
import MetricsGrid from "@/app/components/Backtest/MetricsGrid/page";
import PerformanceChart from "@/app/components/Backtest/PerformanceChart/page";
import TradeAlerts from "@/app/components/Backtest/TradeAlerts/page";
export default function BacktestPage() { 
  const { darkMode } = useTheme();

  const metrics = [
    { label: "Final Capital", value: "$17,458.23", color: "text-green-500" },
    { label: "Win Rate", value: "68.2%" },
    { label: "Max Drawdown", value: "12.5%", color: "text-red-500" },
    { label: "Total Trades", value: "82" },
  ];

  const alerts = [
    { type: "buy", text: "BUY triggered at $65,102.50", time: "2023-11-15 09:30:15 UTC" },
    { type: "sell", text: "SELL triggered at $68,540.00", time: "2023-11-18 14:05:42 UTC" },
    { type: "buy", text: "BUY triggered at $67,980.10", time: "2023-11-20 08:00:05 UTC" },
    { type: "sell", text: "SELL triggered at $71,200.75", time: "2023-11-25 18:45:21 UTC" },
  ];

  return (
    <main className={`flex-1 ${darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"}`}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-4xl font-black tracking-tight">
          Backtest a Strategy
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <BacktestSidebar />

          <div className="flex flex-col gap-8 lg:col-span-2">
            <MetricsGrid metrics={metrics} />
            <PerformanceChart title="Momentum Crossover Performance on BTC/USDT" />
            <TradeAlerts alerts={alerts} />
          </div>
        </div>
      </div>
    </main>
  );
}
