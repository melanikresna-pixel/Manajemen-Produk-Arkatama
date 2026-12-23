"use client";

import { useEffect } from "react";

export default function SWRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => console.log("[PWA] Service Worker terdaftar:", reg.scope))
      .catch((err) => console.warn("[PWA] Gagal mendaftarkan SW:", err));
  }, []);

  return null;
}
