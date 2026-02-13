"use client";

export default function AuthToggle({ mode, setMode, darkMode }: any) {
  return (
    <div className="flex w-full px-0 py-3">
      <div
        className={`flex h-11 flex-1 items-center justify-center rounded-lg p-1 ${
          darkMode ? "bg-white/5" : "bg-gray-200/10"
        }`}
      >
        <label
          onClick={() => setMode("login")}
          className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-sm font-medium ${
            mode === "login"
              ? "bg-[#F90606] text-white shadow-lg shadow-primary/30"
              : darkMode
              ? "text-white/70"
              : "text-black/60"
          }`}
        >
          Log In
        </label>

        <label
          onClick={() => setMode("signup")}
          className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-sm font-medium ${
            mode === "signup"
              ? "bg-[#F90606] text-white shadow-lg shadow-primary/30"
              : darkMode
              ? "text-white/70"
              : "text-black/60"
          }`}
        >
          Sign Up
        </label>
      </div>
    </div>
  );
}
