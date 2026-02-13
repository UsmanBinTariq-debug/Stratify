import React from "react";
import { useTheme } from "@/context/theme-context";

const signals = [
  {
    datetime: "2023-11-15 14:30:05",
    symbol: "ETH/USDT",
    type: "BUY",
    price: "$2,050.15",
    amount: "1.5 ETH",
    pl: "+$250.75",
    typeColorLight: "#000000",
    typeColorDark: "#FFFFFF",
    plColorLight: "#000000",
    plColorDark: "#FFFFFF",
  },
  {
    datetime: "2023-11-15 10:15:22",
    symbol: "ETH/USDT",
    type: "SELL",
    price: "$2,085.40",
    amount: "1.0 ETH",
    pl: "-$75.20",
    typeColorLight: "#f90606",
    typeColorDark: "#FF0000",
    plColorLight: "#f90606",
    plColorDark: "#FF0000",
  },
  {
    datetime: "2023-11-14 22:05:10",
    symbol: "BTC/USDT",
    type: "BUY",
    price: "$36,800.00",
    amount: "0.1 BTC",
    pl: "+$410.00",
    typeColorLight: "#000000",
    typeColorDark: "#FFFFFF",
    plColorLight: "#000000",
    plColorDark: "#FFFFFF",
  },
  {
    datetime: "2023-11-14 18:45:00",
    symbol: "BTC/USDT",
    type: "SELL",
    price: "$37,100.50",
    amount: "0.05 BTC",
    pl: "+$55.00",
    typeColorLight: "#f90606",
    typeColorDark: "#FF0000",
    plColorLight: "#000000",
    plColorDark: "#FFFFFF",
  },
];

export default function ExecutedSignalsTable() {
  const { darkMode } = useTheme();

  const bgColor = darkMode ? "#1a1a1a" : "#FFFFFF";
  const borderColor = darkMode ? "#2d2d2d" : "#E5E7EB";
  const textPrimary = darkMode ? "#FFFFFF" : "#000000";
  const textSecondary = darkMode ? "#D1D5DB" : "#6B7280";

  return (
    <div
      className="flex flex-col gap-4 p-6 rounded-lg border"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
      <h3 style={{ color: textPrimary }} className="text-lg font-bold">
        Executed Signals
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${borderColor}`, color: textSecondary }}>
              <th className="p-3 font-medium">Date/Time</th>
              <th className="p-3 font-medium">Symbol</th>
              <th className="p-3 font-medium">Type</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium">Amount</th>
              <th className="p-3 font-medium">P/L ($)</th>
            </tr>
          </thead>

          <tbody>
            {signals.map((s, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                <td className="p-3" style={{ color: textPrimary }}>{s.datetime}</td>
                <td className="p-3" style={{ color: textPrimary }}>{s.symbol}</td>
                <td className="p-3 font-bold" style={{ color: darkMode ? s.typeColorDark : s.typeColorLight }}>
                  {s.type}
                </td>
                <td className="p-3" style={{ color: textPrimary }}>{s.price}</td>
                <td className="p-3" style={{ color: textPrimary }}>{s.amount}</td>
                <td className="p-3 font-bold" style={{ color: darkMode ? s.plColorDark : s.plColorLight }}>
                  {s.pl}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
