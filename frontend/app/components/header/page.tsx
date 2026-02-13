// components/Header.tsx
"use client";
import React, { useState } from "react";
import { useTheme } from "@/context/theme-context";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const { darkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", path: "/Dashboard" },
    { name: "Strategy Builder", path: "/CreateStrategyPage" },
    { name: "Backtests", path: "/BacktestPage" },
    { name: "Portfolios", path: "/PortfolioPage" },
    { name: "Community", path: "/CommunityFeedPage" },
  ];

  return (
    <header
      className={`sticky top-0 z-10 w-full backdrop-blur-md border-b ${
        darkMode
          ? "bg-[#230f0f]/95 border-[#2d2d2d]/50"
          : "bg-[#f8f5f5]/80 border-[#e5e7eb]/50"
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden flex items-center justify-center text-2xl ${
            darkMode ? "text-white" : "text-black"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Logo */}
        <div
          className={`flex items-center gap-1 ${
            darkMode ? "text-gray-100" : "text-gray-800"
          } mx-auto md:mx-0`}
        >
          <svg
            className="w-6 h-6 text-[#f90606]"
            fill="currentColor"
            viewBox="0 0 48 48"
          >
            <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" />
          </svg>
          <h2 className="text-lg font-bold">Stratify</h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex ml-16 items-center gap-8 mx-auto">
          {menuItems.map((item) => (
            <a
              key={item.name}
              onClick={() => router.push(item.path)}
              className={`text-sm font-medium cursor-pointer ${
                darkMode ? "text-gray-300 hover:text-[#f90606]" : "text-gray-700 hover:text-[#f90606]"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex flex-1 justify-end items-center gap-2">
          <button className="hidden md:flex h-10 px-4 py-2 rounded-lg font-bold text-sm text-white bg-[#f90606]">
            + New Strategy
          </button>

          <button
            className={`hidden md:flex h-10 px-2.5 rounded-lg font-bold text-sm border ${
              darkMode ? "bg-[#1a1a1a] border-[#2d2d2d] text-white" : "bg-white border-[#e5e7eb] text-black"
            }`}
          >
            <span className="material-symbols-outlined text-xl mt-1">
              notifications
            </span>
          </button>

          <button
            className={`flex h-10 px-2.5 rounded-lg font-bold text-sm border ${
              darkMode ? "bg-[#1a1a1a] border-[#2d2d2d] text-white" : "bg-white border-[#e5e7eb] text-black"
            }`}
            onClick={toggleTheme}
          >
            <span className="material-symbols-outlined text-xl mt-1">
              dark_mode
            </span>
          </button>

          <div
            className={`bg-center bg-no-repeat bg-cover rounded-full size-10 ${
              darkMode ? "bg-[#1a1a1a] border border-[#2d2d2d]" : "bg-white border border-[#e5e7eb]"
            }`}
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBaUJB8pEnUmzv3LH_A7MuXo9A-P0eS4MvoFTKwYUqHXBquSsZv-67HqYfHXZEKUeCsOCDy1I431YiE-pmkGWaoitdl4B2PkdrCvdxtLzFCvFRYXuraquPzCTqqRb_dutsU6Um8j04aXwV2v0hTztFT5GqhC3kP_Fhwk4UuWcoi1N1WAWhrkqmB3FmMeew_tsbwhRtM5iui-3azKw1PrtR5aDHyOc0U7zXWnB7utYX3AiVabB6fNO089r_CJvXasltKjWPCs2N-sWRv')",
            }}
          ></div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          className={`md:hidden fixed top-16 left-0 h-full w-54 p-6 flex flex-col gap-4 ${
            darkMode ? "bg-black text-gray-200" : "bg-white/95 text-gray-800"
          } shadow-lg`}
        >
          {menuItems.map((item) => (
            <a
              key={item.name}
              onClick={() => {
                router.push(item.path);
                setMobileMenuOpen(false);
              }}
              className={`px-4 py-2 rounded-md ${
                darkMode ? "hover:bg-gray-700/40 hover:text-[#f90606]" : "hover:bg-gray-200/40 hover:text-[#f90606]"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
