// components/Header.jsx
"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function Header({ title, subtitle }:any) {
  const { darkMode } = useTheme();

  return (
<header
      className={`flex flex-wrap justify-between items-center gap-3 pb-6 border-b 
        ${darkMode ? "bg-black text-white border-gray-800" : "bg-white text-black border-gray-200"}
      `}
    >      <div className="flex flex-col gap-1">
        <p className={`${darkMode ? "text-white" : "text-black"} text-2xl font-bold`}>{title}</p>
        {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-white bg-red-500 ">3</span>
        </button>

        <div className="flex items-center gap-3">
          <img alt="Admin Avatar" className="w-9 h-9 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTdJo_GzU2V5DW8WZJuzq21FMw4wsUBpj3bPLeaQWX8oTZsmyguihMzGeQfe__KWImO1z8vVZExxaEUiL4sZolyzcOkDQRrJfWvC6NR1d6M8U_fDwFLfVe3_yKtZHstgBtzS_-1iGIuv20MWwPw_hlWF86OkNyonCOfiSkhcCeSjUl0iasv9oCSHzv-6ojI3I1xZEjEMJAa3hKxCrpPocs96rfn_m3_sdJeVjRnmU8jzirvz9vlcrNxkIPyr6aJ1ZinBE2kvwKOaRT" />
          <div>
            <p className="text-sm font-semibold text-white">Alex Johnson</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
