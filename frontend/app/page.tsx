"use client";
import { useTheme } from "@/context/theme-context";
import AdminPage from "@/app/Admin/page";
import LoginPage from "@/app/login/page"
export default function Home() {
  const { darkMode, toggleTheme } = useTheme();
  return (
    <>
    <LoginPage/>
      {/* <Header />
      <AdminPage /> */}
    </>
  );
}
