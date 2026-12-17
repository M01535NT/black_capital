"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminTooltip } from "@/components/admin/admin-tooltip";

export function AdminLogoutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const button = (
    <button
      type="button"
      onClick={logout}
      aria-label="Cerrar sesión"
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        compact ? "h-11 w-11 justify-center border-border bg-card px-0 text-ink-body" : "w-full"
      )}
    >
      <LogOut className="h-4 w-4 shrink-0 text-ink-tertiary" />
      {!compact && <span>Cerrar sesión</span>}
    </button>
  );

  return compact ? <AdminTooltip label="Cerrar sesión">{button}</AdminTooltip> : button;
}
