"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Building2, Check, Loader2, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AssignPropertiesButtonProps {
    agentId: string;
    assignedIds: string[];
}

export function AssignPropertiesButton({ agentId, assignedIds }: AssignPropertiesButtonProps) {
    const [open, setOpen] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase query result, typed at runtime by property schema
    const [properties, setProperties] = useState<any[]>([]);
    const [selected, setSelected] = useState<string[]>(assignedIds);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (open) {
            setSelected(assignedIds);
            async function load() {
                const res = await fetch("/api/properties", { headers: { "Content-Type": "application/json" } });
                if (res.ok) {
                    const json = await res.json();
                    if (json.properties) setProperties(json.properties);
                }
            }
            load();
        }
    }, [open, assignedIds]);

    async function save() {
        setLoading(true);
        try {
            // Remove unselected
            const toRemove = assignedIds.filter(id => !selected.includes(id));
            if (toRemove.length > 0) {
                for (const pid of toRemove) {
                    await fetch(`/api/property-agents?agent_id=${agentId}&property_id=${pid}`, {
                        method: "DELETE",
                        headers: { "Content-Type": "application/json" },
                    });
                }
            }

            // Add new
            const toAdd = selected.filter(id => !assignedIds.includes(id));
            if (toAdd.length > 0) {
                for (const pid of toAdd) {
                    await fetch("/api/property-agents", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ agent_id: agentId, property_id: pid }),
                    });
                }
            }

            setOpen(false);
            router.refresh();
        } catch (err) {
            console.error("Error saving assignments:", err);
        } finally {
            setLoading(false);
        }
    }

    const filtered = properties.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Button
                onClick={() => setOpen(true)}
                className="gap-2 text-sm"
            >
                <Building2 className="h-4 w-4" /> Asignar inventario
            </Button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div className="flex max-h-[80dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl">
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-border p-4">
                            <h3 className="text-base font-medium text-foreground">Asignar inventario</h3>
                            <button
                                type="button"
                                aria-label="Cerrar diálogo"
                                onClick={() => setOpen(false)}
                                className="rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Search */}
                        <div className="border-b border-border p-3">
                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Buscar propiedad..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="w-full rounded-xl border border-border-strong bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                />
                            </div>
                        </div>

                        {/* Property List */}
                        <div className="flex-1 space-y-1 overflow-y-auto p-2">
                            {filtered.length === 0 ? (
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    {search ? "Sin resultados" : "No hay propiedades disponibles"}
                                </p>
                            ) : (
                                filtered.map((prop) => {
                                    const isSelected = selected.includes(prop.id);
                                    return (
                                        <button
                                            key={prop.id}
                                            type="button"
                                            onClick={() => {
                                                setSelected(prev =>
                                                    prev.includes(prop.id)
                                                        ? prev.filter(id => id !== prop.id)
                                                        : [...prev, prop.id]
                                                );
                                            }}
                                            className={cn(
                                                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                                isSelected
                                                    ? "bg-primary/10 text-foreground"
                                                    : "text-ink-body hover:bg-surface hover:text-foreground"
                                            )}
                                        >
                                            <div className={cn(
                                                "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                                                isSelected
                                                    ? "border-primary bg-primary"
                                                    : "border-border-strong"
                                            )}>
                                                {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="truncate font-medium">{prop.title}</div>
                                                <div className="text-xs text-muted-foreground">
                                                    {prop.business_type}
                                                </div>
                                            </div>
                                            <span className="truncate text-xs font-semibold tabular-nums text-primary">
                                                {new Intl.NumberFormat("es-MX", {
                                                    style: "currency",
                                                    currency: prop.currency,
                                                    notation: "compact",
                                                }).format(prop.price)}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between border-t border-border p-4">
                            <span className="text-sm text-muted-foreground tabular-nums">
                                {selected.length} seleccionada{selected.length !== 1 ? "s" : ""}
                            </span>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={save}
                                    disabled={loading}
                                >
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Guardar"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
