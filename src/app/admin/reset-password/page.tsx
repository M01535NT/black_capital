"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { adminNoticeClass } from "@/components/admin/admin-ui";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    const supabase = createClient();
    const origin = window.location.origin;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${origin}/admin/update-password`,
    });

    if (resetError) setError("No se pudo enviar el enlace. Intenta nuevamente.");
    else setMessage("Si el correo existe, recibirá un enlace para restaurar la contraseña.");
    setLoading(false);
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-7"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="text-center">
          <h1 className="text-xl font-medium tracking-[-0.02em] text-foreground">Restaurar acceso</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enviaremos un enlace de recuperación al correo del usuario.
          </p>
        </div>
        <label className="block space-y-2 text-sm font-medium text-muted-foreground">
          <span>Correo electrónico</span>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@empresa.com"
            className="bg-background"
          />
        </label>
        {message && <p className={adminNoticeClass}>{message}</p>}
        {error && (
          <p role="alert" className="rounded-xl border border-error/30 bg-error/10 px-3.5 py-2.5 text-sm text-foreground">
            {error}
          </p>
        )}
        <Button disabled={loading || !email} className="min-h-11 w-full">
          {loading ? "Enviando..." : "Enviar enlace"}
        </Button>
        <Link
          href="/admin/login"
          className="flex min-h-10 items-center justify-center text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          Volver al login
        </Link>
      </form>
    </div>
  );
}
