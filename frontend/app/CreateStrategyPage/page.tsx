"use client"
import Sidebar from "@/app/components/Sidebar/page";
import CreateStrategyForm from "@/app/components/createstrategy/CreateStrategyForm/page";
import RuleList from "@/app/components/createstrategy/RuleList/page";
import { useTheme } from "@/context/theme-context";
export default function CreateStrategyPage() {
  const { darkMode, toggleTheme } = useTheme();

  const menuItems = [
    { label: "Dashboard", href: "#", icon: "dashboard" },
    { label: "Create Strategy", href: "#", icon: "add_circle", active: true },
    { label: "My Strategies", href: "#", icon: "list_alt" },
    { label: "Portfolio", href: "#", icon: "pie_chart" },
    { label: "Community", href: "#", icon: "group" },
  ];

  const bottomItems = [
    { label: "Settings", href: "#", icon: "settings" },
    { label: "Help", href: "#", icon: "help" },
  ];

  const rules = [
    {
      type: "Entry Condition",
      pair: "BTC/USD",
      indicator: "RSI(14)",
      condition: "Below",
      value: "30",
      icon: "login",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      type: "Exit Condition",
      pair: "BTC/USD",
      indicator: "RSI(14)",
      condition: "Above",
      value: "70",
      icon: "logout",
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div
      className={`flex min-h-screen 
    ${darkMode ? "bg-black" : "bg-[#f8f5f5]"}`}
    >
      <Sidebar menuItems={menuItems} bottomItems={bottomItems} />

      <main
        className={`flex-1 overflow-y-auto px-4 py-10 
      ${darkMode ? "text-white" : "text-black"}`}
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl font-black">Create New Strategy</h1>

          <CreateStrategyForm />
          <RuleList rules={rules} />
        </div>
      </main>
    </div>
  );
}
