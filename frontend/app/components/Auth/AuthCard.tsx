"use client";

import { useRouter } from "next/navigation";
import AuthToggle from "./AuthToggle";
import AuthFields from "./AuthFields";
import SocialButtons from "./SocialButtons";
import AuthFooter from "./AuthFooter";

export default function AuthCard({ mode, setMode, darkMode }: any) {
  return (
    <div
      className={`w-full rounded-xl border p-6 sm:p-8 shadow-2xl backdrop-blur-lg ${
        darkMode ? "border-white/10 bg-black/50" : "border-gray-200 bg-white/50"
      }`}
    >
      {/* Logo */}
      <div className="flex flex-col items-center pb-6">
        <p
          className={`text-[28px] font-bold tracking-wide ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          Stratify
        </p>
        <p
          className={`${darkMode ? "text-white/60" : "text-black/60"} text-sm`}
        >
          AI-Powered Crypto Strategy
        </p>
      </div>

      {/* Tabs */}
      <AuthToggle mode={mode} setMode={setMode} darkMode={darkMode} />

      {/* Form Fields */}
      <AuthFields mode={mode} darkMode={darkMode} />

      {/* Divider */}
      {mode === "login" && (
        <div className="relative flex items-center py-6">
          <div
            className={`flex-grow border-t ${
              darkMode ? "border-white/20" : "border-gray-300/40"
            }`}
          ></div>
          <span
            className={`${
              darkMode ? "text-white/60" : "text-black/60"
            } mx-4 text-sm`}
          >
            Or continue with
          </span>
          <div
            className={`flex-grow border-t ${
              darkMode ? "border-white/20" : "border-gray-300/40"
            }`}
          ></div>
        </div>
      )}
      {mode === "login" && <SocialButtons darkMode={darkMode} />}

      {/* Social Login */}

      {/* Footer */}
      <AuthFooter mode={mode} setMode={setMode} darkMode={darkMode} />
    </div>
  );
}
