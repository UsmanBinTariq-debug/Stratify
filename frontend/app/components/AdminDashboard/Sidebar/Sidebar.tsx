// components/Sidebar.jsx
"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import Link from "next/link";

export default function Sidebar() {
  const { darkMode } = useTheme();

  return (
    <aside className={`w-64 flex flex-col ${darkMode ? "bg-[#111111] text-white" : "bg-white text-black"} border-r ${darkMode ? "border-gray-800" : "border-gray-200"} p-4`}>
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 p-2">
            <div className="bg-cover rounded-full w-10 h-10" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBhtx7BG1p84INa3PVJn9APn4JoBJfh7OJMzRhgWEDBeEaQQVZBXb2wm3gIlJHDNsA-AZ41TrJREcofumWKg8xUvd4DQAk5uBrZXOL6GYHniA4K4jc8xcqw988oG1LuSy-vHu4MrRQUqzpFx9vxYWiklcTi-_S0RqVhu5PeU-HlyYYgVSa3Nyhuq_W6hTRWD5jqq7Nipgb_wS6tHndTBOacsEQ2wSvntRSdwvM4KxN7rZ3HF3cv1Q3XW4116nYY5TZPJcioboNzK6lM')` }} />
            <div>
              <h1 className="text-base font-bold">{/* app name */}Stratify</h1>
              <p className="text-sm text-gray-400">Admin Panel</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 relative text-primary">
              <div className="absolute left-0 top-0 h-full w-1 rounded-r-full bg-primary" />
              <span className="material-symbols-outlined">dashboard</span>
              <p className="text-sm font-semibold">Dashboard</p>
            </Link>

            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-gray-400">group</span>
              <p className="text-sm text-gray-300">Users</p>
            </Link>

            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-gray-400">monitoring</span>
              <p className="text-sm text-gray-300">Strategies</p>
            </Link>

            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-gray-400">list_alt</span>
              <p className="text-sm text-gray-300">Logs</p>
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-1">
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-gray-400">settings</span>
            <p className="text-sm text-gray-300">Settings</p>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined text-gray-400">logout</span>
            <p className="text-sm text-gray-300">Logout</p>
          </Link>
        </div>
      </div>
    </aside>
  );
}
