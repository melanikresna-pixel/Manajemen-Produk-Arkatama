"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  Package,
  Plus,
  LogOut,
  User,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth";

const sidebarItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/products", label: "Manajemen Produk", icon: Package },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground border-r border-border",
        pathname === "/" ? "hidden" : ""
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 h-16 px-6 bg-sidebar/80 backdrop-blur-sm border-b border-border">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-primary-foreground font-bold text-lg">P</span>
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Manajemen Produk
          </span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-secondary hover:text-accent-foreground"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-primary-foreground" : "text-sidebar-foreground")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Button
            onClick={() => signOut()}
            variant="destructive"
            className="w-full flex items-center gap-2 text-sm"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </Button>
        </div>
      </div>
    </aside>
  );
}
