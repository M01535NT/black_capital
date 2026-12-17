"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/layout/Logo";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasAdmin, setHasAdmin] = useState<boolean | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/setup-status", { cache: "no-store" });
        if (!mounted) return;
        if (!res.ok) {
          setHasAdmin(true);
          return;
        }

        const data = await res.json().catch(() => ({}));
        setHasAdmin(Boolean(data?.hasAdmin));
      } catch {
        if (mounted) setHasAdmin(true);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (authError) {
      setError("Correo o contraseña incorrectos.");
      setLoading(false);
      return;
    }

    router.push(from);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-7"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
        <Lock className="h-5 w-5" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-muted-foreground">
          Correo de acceso
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-tertiary"
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@blackcapital.mx"
            autoComplete="email"
            autoFocus
            disabled={loading}
            className="h-11 bg-background pl-10 text-foreground"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="block text-sm font-medium text-muted-foreground">
          Contraseña
        </label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            disabled={loading}
            className="h-11 bg-background pr-12 text-foreground"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            disabled={loading || !password}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-error/30 bg-error/10 px-3.5 py-2.5 text-sm text-foreground">
          {error}
        </p>
      )}

      <Button type="submit" disabled={loading || !email || !password} className="min-h-11 w-full">
        {loading ? "Verificando..." : "Acceder"}
      </Button>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground">
        <Link
          href="/admin/reset-password"
          className="inline-flex min-h-11 items-center transition-colors hover:text-primary"
        >
          Olvidé mi contraseña
        </Link>
        {hasAdmin === false && (
          <Link
            href="/admin/setup"
            className="inline-flex min-h-11 items-center text-primary hover:underline underline-offset-4"
          >
            Crear primer admin
          </Link>
        )}
      </div>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo href="/" variant="mark" size="md" tone="gold" />
          <h1 className="mt-3 text-sm font-medium text-muted-foreground">Panel de administración</h1>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
              Cargando...
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
