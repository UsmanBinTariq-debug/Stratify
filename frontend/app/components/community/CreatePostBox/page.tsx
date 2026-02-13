"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function CreatePostBox() {
  const { darkMode } = useTheme();

  const bgColor = darkMode ? "#1a1a1a" : "#ffffff";
  const borderColor = darkMode ? "#2d2d2d" : "#e5e7eb";
  const textPrimary = darkMode ? "#ffffff" : "#000000";
  const textSecondary = darkMode ? "#d1d5db" : "#6b7280";
  const placeholder = darkMode ? "#9ca3af" : "#9ca3af"; // same both
  const hoverColor = darkMode ? "#2d2d2d" : "#f3f4f6";

  return (
    <div
      className="flex items-start gap-4 rounded-xl border p-4"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
      {/* Avatar */}
      <div
        className="mt-1 h-10 w-10 shrink-0 rounded-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxJB5R3sVmtN1Mmz1OEzfHPpKowMKLoatUIrvaJKyXcbG6zAcKLcWeIHP2kpSpZEeJWeaXZFm2sJnRA7smn-a-hkC3jOqugYvar32u81vNrBgfFTpzcJ9vZ8PxC-4fZ75H5VljOFzhiUWFjP5l4uo0uiVrJJ-BS7j1HmPg0L5yXNhT4LAcYBFzokIMpN2l_K5mLGxBrHk8ULdaiJh0TmV4FO6TyiOww9g0ylRNliyixZfDLc-vASDdulCgRGTwtvaRF10riYWKQrRt')",
        }}
      />

      {/* Input + Buttons */}
      <div className="flex w-full flex-col">
        {/** Use Tailwind placeholder utility instead of invalid inline ::placeholder style */}
        <textarea
          className={`w-full resize-none border-0 bg-transparent p-0 text-base focus:outline-none focus:ring-0 ${
            darkMode ? "placeholder:text-white/40" : "placeholder:text-black/40"
          }`}
          placeholder="Share your latest strategy or ask a question..."
          rows={2}
          style={{
            color: textPrimary,
            caretColor: textPrimary,
          }}
        />

        <div className="mt-2 flex items-center justify-between">
          {/* Left Icons */}
          <div className="flex items-center gap-1" style={{ color: textSecondary }}>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors"
              style={{ color: textSecondary }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span className="material-symbols-outlined text-xl">image</span>
            </button>

            <button
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors"
              style={{ color: textSecondary }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = hoverColor)}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span className="material-symbols-outlined text-xl">attach_file</span>
            </button>
          </div>

          {/* Post Button */}
          <button className="h-8 px-4 rounded-md bg-[#F90606] text-white text-sm font-medium hover:bg-primary/90">
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
