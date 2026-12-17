"use client";

import { useState } from "react";
import { Loader2, MailPlus, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminBadgeAccentClass, adminBadgeMutedClass, adminCardClass } from "@/components/admin/admin-ui";

interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "agent";
  agent_id: string | null;
  is_active: boolean;
  invited_at: string | null;
  last_seen_at: string | null;
}

export function UsersClient({ initialUsers }: {
  initialUsers: AdminUser[];
}) {
  const [users, setUsers] = useState(initialUsers);
  const [form, setForm] = useState({ full_name: "", email: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function refreshUsers() {
    const res = await fetch("/api/admin/users");
    if (!res.ok) return;
    const json = await res.json();
    setUsers(json.users || []);
  }

  async function invite(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "No se pudo invitar usuario.");
    } else {
      setForm({ full_name: "", email: "" });
      await refreshUsers();
    }
    setSaving(false);
  }

  async function toggleActive(user: AdminUser) {
    await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, is_active: !user.is_active }),
    });
    setUsers((current) => current.map((item) => item.id === user.id ? { ...item, is_active: !item.is_active } : item));
  }

  return (
    <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
      <form onSubmit={invite} className={`${adminCardClass} min-w-0 space-y-4 p-5`}>
        <div>
          <h2 className="text-base font-medium text-foreground">Invitar administrador</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Para agentes usa la sección Equipo. Aquí solo se gestiona acceso administrativo.</p>
        </div>
        <Input value={form.full_name} onChange={(e) => setForm((prev) => ({ ...prev, full_name: e.target.value }))} placeholder="Nombre completo" />
        <Input type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} placeholder="correo@empresa.com" />
        {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        <Button disabled={saving || !form.email || !form.full_name} className="w-full">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <><MailPlus className="mr-2 h-4 w-4" /> Invitar administrador</>}
        </Button>
      </form>

      <div className={`${adminCardClass} overflow-hidden`}>
        <div className="hidden grid-cols-[1fr_120px_120px] border-b border-border px-4 py-3 text-xs font-medium text-muted-foreground sm:grid">
          <span>Usuario</span>
          <span>Rol</span>
          <span>Acceso</span>
        </div>
        {users.map((user) => (
          <div key={user.id} className="grid gap-3 border-b border-border px-4 py-4 last:border-b-0 sm:grid-cols-[1fr_120px_120px] sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{user.full_name}</p>
                <p className="truncate text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <span className="text-sm capitalize text-ink-body sm:block">
              <span className="mr-2 text-xs text-muted-foreground sm:hidden">Rol</span>
              {user.role}
            </span>
            <button
              type="button"
              onClick={() => toggleActive(user)}
              className={`w-fit border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${user.is_active ? adminBadgeAccentClass : adminBadgeMutedClass}`}
            >
              {user.is_active ? "Activo" : "Inactivo"}
            </button>
          </div>
        ))}
        {users.length === 0 && <p className="px-4 py-12 text-center text-sm text-muted-foreground">No hay usuarios registrados.</p>}
      </div>
    </div>
  );
}
