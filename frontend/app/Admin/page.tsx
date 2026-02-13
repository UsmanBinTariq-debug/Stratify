// pages/admin/index.jsx
"use client";
import React from "react";
import Sidebar from "@/app/components/AdminDashboard/Sidebar/Sidebar";
import Header from "@/app/components/AdminDashboard/Header/Header";
import Cards from "@/app/components/AdminDashboard/Cards/Cards";
import UserTable from "@/app/components/AdminDashboard/UserTable/UserTable";
import { useTheme } from "@/context/theme-context";

const cardsData = [
  { id: "users", title: "Total Users", value: "1,420", icon: "group" },
  { id: "strategies", title: "Total Strategies", value: "5,891", icon: "monitoring" },
  { id: "activity", title: "Recent Activity", value: "32 New Users Today", icon: "update" },
];

const users = [
  { name: "Alex Johnson", email: "alex.j@example.com", role: "Admin", status: "Active", lastActive: "2 hours ago", avatar: "https://.../avatar1.jpg" },
  { name: "Maria Garcia", email: "maria.g@example.com", role: "User", status: "Suspended", lastActive: "5 days ago", avatar: "https://.../avatar2.jpg" },
  { name: "Chen Wei", email: "chen.w@example.com", role: "User", status: "Active", lastActive: "1 day ago", avatar: "https://.../avatar3.jpg" },
];

export default function AdminPage() {
  const { darkMode } = useTheme();

  return (
    <div className={`min-h-screen flex font-display ${darkMode ? "bg-black text-gray-300" : "bg-[#F7F7F7] text-gray-900"}`}>
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex flex-col gap-8">
          <Header title="Admin Dashboard" subtitle="System Overview & Controls" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Cards items={cardsData} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* User Management Table */}
            <div className="lg:col-span-2">
              <div className={`${darkMode ? "bg-[#1A1A1A] border-gray-800" : "bg-white border-gray-200"} rounded-lg border p-6`}>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className={darkMode ? "text-white text-lg font-semibold" : "text-gray-900 text-lg font-semibold"}>User Management</h2>
                    <div className="flex gap-2">
                      <button className={`${darkMode ? "bg-gray-800/50 border-gray-700 text-gray-300" : "bg-gray-100 border-gray-300 text-gray-700"} flex h-9 items-center justify-center gap-x-2 rounded-md border px-3`}>
                        <p className="text-sm">Filter by Role</p>
                        <span className={`${darkMode ? "text-gray-400" : "text-gray-500"} material-symbols-outlined`}>expand_more</span>
                      </button>
                      <button className={`${darkMode ? "bg-gray-800/50 border-gray-700 text-gray-300" : "bg-gray-100 border-gray-300 text-gray-700"} flex h-9 items-center justify-center gap-x-2 rounded-md border px-3`}>
                        <p className="text-sm">Filter by Status</p>
                        <span className={`${darkMode ? "text-gray-400" : "text-gray-500"} material-symbols-outlined`}>expand_more</span>
                      </button>
                    </div>
                  </div>

                  <UserTable users={users} />
                </div>
              </div>
            </div>

            {/* Recent Audit Logs */}
            <div>
              <div className={`${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} rounded-lg border p-6`}>
                <h2 className={darkMode ? "text-white text-lg font-semibold" : "text-gray-900 text-lg font-semibold"}>Recent Audit Logs</h2>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex items-start gap-3">
                    <div className={`${darkMode ? "bg-gray-800" : "bg-gray-100"} mt-1 flex h-8 w-8 items-center justify-center rounded-full`}>
                      <span className={`${darkMode ? "text-gray-400" : "text-gray-500"} material-symbols-outlined text-sm`}>person_add</span>
                    </div>
                    <div>
                      <p className={darkMode ? "text-gray-300 text-sm" : "text-gray-800 text-sm"}>
                        New user registered: <span className={darkMode ? "font-medium text-white" : "font-medium text-gray-900"}>dave.r@example.com</span>
                      </p>
                      <p className="text-primary text-xs">2 min ago</p>
                    </div>
                  </div>

                  <button className="w-full text-center text-sm font-medium text-primary hover:underline mt-2">View all logs</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
