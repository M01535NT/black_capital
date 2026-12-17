"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function AdminSetupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasAdmin, setHasAdmin] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/setup-status", { cache: "no-store" });
        if (!mounted) return;
        if (!res.ok) return;
        const data = await res.json().catch(() => ({}));
        setHasAdmin(Boolean(data?.hasAdmin));
      } catch {
        // Si la validación falla, no bloqueamos el flujo.
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin/setup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, password, setupToken }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      if (res.status === 409) {
        setHasAdmin(true);
      }
      setError(body.error || "No se pudo crear el admin inicial.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (signInError) {
      router.push("/admin/login");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-4">
      {hasAdmin ? (
        <div className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-6 text-center sm:p-7">
          <p className="text-sm text-foreground">
            Esta pantalla solo sirve para crear el primer administrador.
          </p>
          <p className="text-xs text-muted-foreground">
            Si tu acceso es para agente o asesor, pide invitación desde un admin activo.
          </p>
          <p className="text-xs text-muted-foreground">
            La invitación generará acceso al panel y te permitirá registrarte con tu contraseña.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <Link
              href="/admin/login?from=%2Fadmin%2Fusers"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
            >
              Ir al login
            </Link>
          </div>
        </div>
      ) : hasAdmin === null ? (
        <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Verificando configuración del panel...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-7"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-medium tracking-[-0.02em] text-foreground">
              Invitación de administrador
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Usa este formulario solo si aún no existe ningún administrador.
            </p>
          </div>
          <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nombre completo" aria-label="Nombre completo" className="bg-background" />
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@empresa.com" aria-label="Correo electrónico" className="bg-background" />
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña inicial" aria-label="Contraseña inicial" className="bg-background" />
          <Input type="password" value={setupToken} onChange={(e) => setSetupToken(e.target.value)} placeholder="Token de setup" aria-label="Token de setup" className="bg-background" />
          {error && (
            <p role="alert" className="rounded-xl border border-error/30 bg-error/10 px-3.5 py-2.5 text-sm text-foreground">
              {error}
            </p>
          )}
          <Button
            disabled={loading || !fullName || !email || password.length < 8 || !setupToken}
            className="min-h-11 w-full"
          >
            {loading ? "Creando..." : "Crear administrador inicial"}
          </Button>
        </form>
      )}
    </div>
  );
}
