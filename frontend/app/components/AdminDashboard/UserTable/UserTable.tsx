// components/UserTable.jsx
"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function UserTable({ users = [] }: { users: any[] }) {
  const { darkMode } = useTheme();

  return (
    <div className={`overflow-x-auto rounded-lg ${darkMode ? "bg-black" : "bg-white"} p-4`}>
      <table className={`w-full text-left ${darkMode ? "text-gray-300" : "text-gray-800"}`}>
        <thead className={darkMode ? "border-b border-gray-700" : "border-b border-gray-300"}>
          <tr>
            <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">User</th>
            <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Role</th>
            <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Status</th>
            <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Last Active</th>
            <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className={darkMode ? "divide-y divide-gray-700" : "divide-y divide-gray-200"}>
          {users.map((u, idx) => (
            <tr key={idx} className={darkMode ? "hover:bg-gray-800/50" : "hover:bg-gray-100"}>
              <td className="p-4 align-middle">
                <div className="flex items-center gap-3">
                  <img
                    alt={`${u.name} avatar`}
                    className="w-10 h-10 rounded-full"
                    src={u.avatar || "https://via.placeholder.com/40"}
                  />
                  <div>
                    <span className={darkMode ? "font-medium text-white text-sm" : "font-medium text-black text-sm"}>
                      {u.name}
                    </span>
                    <p className={darkMode ? "text-gray-400 text-xs" : "text-gray-500 text-xs"}>{u.email}</p>
                  </div>
                </div>
              </td>
              <td className={darkMode ? "p-4 text-sm text-gray-400 align-middle" : "p-4 text-sm text-gray-800 align-middle"}>
                {u.role}
              </td>
              <td className="p-4 align-middle">
                <span
                  className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                    u.status === "Active"
                      ? darkMode
                        ? "bg-green-900/50 text-green-300"
                        : "bg-green-100 text-green-800"
                      : darkMode
                      ? "bg-red-900/50 text-red-400"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {u.status}
                </span>
              </td>
              <td className={darkMode ? "p-4 text-sm text-gray-400 align-middle" : "p-4 text-sm text-gray-800 align-middle"}>
                {u.lastActive}
              </td>
              <td className="p-4 align-middle text-right">
                <button className={darkMode ? "text-primary hover:underline text-sm font-medium mr-3" : "text-blue-600 hover:underline text-sm font-medium mr-3"}>
                  Promote
                </button>
                <button className={darkMode ? "text-gray-500 hover:text-primary text-sm font-medium" : "text-gray-700 hover:text-blue-600 text-sm font-medium"}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className={`flex justify-between items-center pt-4 border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}>
        <span className={darkMode ? "text-gray-400 text-sm" : "text-gray-600 text-sm"}>
          Showing 1 to {users.length} of {users.length} users
        </span>
        <div className="flex items-center gap-2">
          <button className={`px-3 py-1.5 border rounded-md text-sm ${darkMode ? "border-gray-700 hover:bg-gray-800 text-gray-300" : "border-gray-300 hover:bg-gray-100 text-gray-700"}`}>Previous</button>
          <button className={`px-3 py-1.5 border rounded-md text-sm ${darkMode ? "border-primary bg-primary text-white" : "border-blue-600 bg-blue-600 text-white"}`}>1</button>
          <button className={`px-3 py-1.5 border rounded-md text-sm ${darkMode ? "border-gray-700 hover:bg-gray-800 text-gray-300" : "border-gray-300 hover:bg-gray-100 text-gray-700"}`}>2</button>
          <button className={`px-3 py-1.5 border rounded-md text-sm ${darkMode ? "border-gray-700 hover:bg-gray-800 text-gray-300" : "border-gray-300 hover:bg-gray-100 text-gray-700"}`}>Next</button>
        </div>
      </div>
    </div>
  );
}
