"use client";

import { useAuth } from "@/components/providers";
import { AuthGuard } from "@/components/auth-guard";
import { Sidebar } from "@/components/sidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64">
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}
