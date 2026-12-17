"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { adminBadgeAccentClass, adminBadgeClass, adminBadgeMutedClass } from "@/components/admin/admin-ui";

const STATUS_OPTIONS = [
    { value: "new", label: "Nuevo", color: adminBadgeAccentClass, dot: "bg-primary" },
    { value: "contacted", label: "Contactado", color: adminBadgeClass, dot: "bg-foreground/60" },
    { value: "qualified", label: "Calificado", color: adminBadgeClass, dot: "bg-foreground/60" },
    { value: "lost", label: "Perdido", color: adminBadgeMutedClass, dot: "bg-border-hover" },
    { value: "won", label: "Ganado", color: adminBadgeAccentClass, dot: "bg-success" },
];

interface LeadActionsProps {
    leadId: string;
    currentStatus: string;
    showInline?: boolean;
}

export function LeadActions({ leadId, currentStatus, showInline }: LeadActionsProps) {
    const [status, setStatus] = useState(currentStatus);
    const [open, setOpen] = useState(false);
    const [notes, setNotes] = useState("");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const router = useRouter();

    async function changeStatus(newStatus: string) {
        setSaving(true);
        setMessage("");
        try {
            const res = await fetch("/api/leads", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: leadId, status: newStatus }),
            });
            if (!res.ok) {
                const json = await res.json().catch(() => ({}));
                throw new Error(json.error || "Error al actualizar estado");
            }
            setStatus(newStatus);
            setOpen(false);
            setMessage("Estado actualizado");
            router.refresh();
        } catch (err) {
            setMessage(err instanceof Error ? err.message : "Error");
        } finally {
            setSaving(false);
        }
    }

    async function saveNotes() {
        if (!notes.trim()) return;
        setSaving(true);
        setMessage("");
        try {
            const res = await fetch("/api/lead-activities", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lead_id: leadId, type: "note", body: notes }),
            });

            if (!res.ok) {
                const json = await res.json().catch(() => ({}));
                throw new Error(json.error || "Error al guardar nota");
            }
            setNotes("");
            setMessage("Nota guardada");
            router.refresh();
        } catch (err) {
            setMessage(err instanceof Error ? err.message : "Error");
        } finally {
            setSaving(false);
        }
    }

    if (showInline) {
        return (
            <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                    {STATUS_OPTIONS.map((opt) => (
                        <button
                            type="button"
                            key={opt.value}
                            onClick={() => changeStatus(opt.value)}
                            disabled={saving || opt.value === status}
                            className={cn(
                                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                opt.value === status
                                    ? opt.color
                                    : "border-border-strong bg-transparent text-muted-foreground hover:border-border-hover hover:text-foreground"
                            )}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>

                <div className="space-y-2 border-t border-border pt-3">
                    <Textarea
                        placeholder="Agregar nota de seguimiento..."
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        className="h-20 text-sm"
                    />
                    <div className="flex items-center justify-between">
                        {message && <span className="text-xs text-primary">{message}</span>}
                        <Button
                            size="sm"
                            onClick={saveNotes}
                            disabled={saving || !notes.trim()}
                            className="ml-auto text-xs"
                        >
                            {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />}
                            Guardar nota
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            <Button
                onClick={() => setOpen(!open)}
                className="gap-2"
            >
                Cambiar estado <ChevronDown className="h-4 w-4" />
            </Button>
            {open && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
                    <div className="absolute right-0 top-full z-20 mt-1.5 min-w-[180px] overflow-hidden rounded-xl border border-border-strong bg-card p-1 shadow-2xl">
                        {STATUS_OPTIONS.map((opt) => (
                            <button
                                type="button"
                                key={opt.value}
                                onClick={() => changeStatus(opt.value)}
                                disabled={opt.value === status}
                                className={cn(
                                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                                    opt.value === status
                                        ? "bg-primary/10 font-medium text-primary"
                                        : "text-ink-body hover:bg-surface hover:text-foreground"
                                )}
                            >
                                <span className={cn("h-2 w-2 rounded-full", opt.dot)} />
                                {opt.label}
                                {opt.value === status && <Check className="ml-auto h-3.5 w-3.5" />}
                            </button>
                        ))}
                    </div>
                </>
            )}
            {message && <span className="ml-2 text-xs text-primary">{message}</span>}
        </div>
    );
}
