"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getUser, setSession, logout, type AuthUser } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";

type AuthContextType = {
  user: AuthUser | null;
  loading: boolean;
  signIn: (user: AuthUser) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existing = getUser();
    setUser(existing);
    setLoading(false);
  }, []);

  const signIn = useCallback((user: AuthUser) => {
    setSession(user);
    setUser(user);
  }, []);

  const signOut = useCallback(() => {
    logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
      <Toaster />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam <Providers>");
  return ctx;
}
