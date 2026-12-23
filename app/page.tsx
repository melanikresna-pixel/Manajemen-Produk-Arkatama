"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers";
import LoginForm from "@/components/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight">Manajemen Produk</h2>
          <p className="text-sm text-muted-foreground">
            Aplikasi PWA + SPA untuk mengelola produk Anda
          </p>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Masuk ke sistem</CardTitle>
            <CardDescription>
              Silakan masuk dengan akun Anda sebelum mengelola produk.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <LoginForm />
          </CardContent>
        </Card>

        <p className="mt-6 text-xs text-center text-muted-foreground">
          Akun demo DummyJSON:{" "}
          <code className="font-mono">kminchelle</code> /
          <code className="font-mono">0lelplR</code>
        </p>
      </div>
    </div>
  );
}
