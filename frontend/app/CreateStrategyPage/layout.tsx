"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/app/components/header/page";
import { isLoggedIn } from "@/utils/auth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  // Wait for hydration and authentication check
  useEffect(() => {
    setHydrated(true); // mark client-side hydration
    if (!isLoggedIn()) {
      router.push("/login"); // redirect to login if not authenticated
    } else {
      setAuthenticated(true); // allow rendering if authenticated
    }
  }, [router]);

  // If the page is still hydrating or checking authentication, show loading screen
  if (!hydrated || !authenticated) {
    return (
      <div className="fixed top-0 left-0 right-0 bottom-0 flex justify-center items-center bg-[#00000080] z-50">
        <div className="bg-red-600 p-6 rounded-lg text-white font-bold text-lg flex flex-col items-center">
          <span className="material-symbols-outlined text-6xl">autorenew</span>
          <p className="mt-4">Stratify Loading...</p>
        </div>
      </div>
    );
  }

  // After hydration and auth check, render the actual page content
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
