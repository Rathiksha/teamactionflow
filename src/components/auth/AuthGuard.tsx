"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== "/login") {
      router.push("/login");
    }
  }, [user, loading, router, pathname]);

  // If loading auth state, you can show a full screen loader here
  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#0A0F1E]">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If we are not logged in, and we are not on the login page, don't render children to prevent flash of content
  if (!user && pathname !== "/login") {
    return null;
  }

  return <>{children}</>;
}
