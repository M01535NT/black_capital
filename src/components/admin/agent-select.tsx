"use client";

import { useState, useEffect, useRef } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface AgentOption {
    id: string;
    full_name: string;
    email: string | null;
    phone: string | null;
    photo_url: string | null;
}

interface AgentSelectProps {
    value: string[];
    onChange: (ids: string[]) => void;
    disabled?: boolean;
}

export function AgentSelect({ value, onChange, disabled }: AgentSelectProps) {
    const [agents, setAgents] = useState<AgentOption[]>([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch("/api/agents", {
                    headers: { "Content-Type": "application/json" },
                });
                if (res.ok) {
                    const json = await res.json();
                    if (json.agents) setAgents(json.agents.filter((a: AgentOption & { is_active?: boolean }) => a.is_active));
                } else {
                    setError("Error al cargar agentes");
                }
            } catch {
                setError("Error de conexión");
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    // Close on click outside
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const selectedAgents = agents.filter(a => value.includes(a.id));

    function toggleAgent(id: string) {
        if (value.includes(id)) {
            onChange(value.filter(v => v !== id));
        } else {
            onChange([...value, id]);
        }
    }

    return (
        <div ref={ref} className="relative">
            <div
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-expanded={open}
                aria-disabled={disabled}
                onClick={() => !disabled && setOpen(!open)}
                onKeyDown={(e) => {
                    if (disabled) return;
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpen((prev) => !prev);
                    }
                }}
                className={cn(
                    "flex min-h-10 w-full cursor-pointer items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3 py-2 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary/50",
                    disabled && "cursor-not-allowed opacity-50",
                    open && "border-primary/50 ring-2 ring-primary/20"
                )}
            >
                <div className="flex flex-1 flex-wrap gap-1.5">
                    {selectedAgents.length === 0 ? (
                        <span className="text-muted-foreground">Seleccionar agente(s)...</span>
                    ) : (
                        selectedAgents.map(a => (
                            <span
                                key={a.id}
                                className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                            >
                                {a.full_name.split(" ")[0]}
                                <button
                                    type="button"
                                    aria-label={`Quitar a ${a.full_name}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleAgent(a.id);
                                    }}
                                    className="rounded-full p-0.5 text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        ))
                    )}
                </div>
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
            </div>

            {open && (
                <div className="absolute z-50 mt-1.5 w-full min-w-[280px] overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl shadow-black/50">
                    {loading ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">Cargando agentes...</div>
                    ) : error ? (
                        <div className="p-4 text-center text-sm text-destructive">{error}</div>
                    ) : agents.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            No hay agentes activos. <Link href="/admin/agents/new" className="text-primary underline underline-offset-4">Registra uno</Link>
                        </div>
                    ) : (
                        <div className="max-h-60 divide-y divide-border overflow-y-auto">
                            {agents.map((agent) => {
                                const isSelected = value.includes(agent.id);
                                return (
                                    <button
                                        key={agent.id}
                                        type="button"
                                        onClick={() => toggleAgent(agent.id)}
                                        className={cn(
                                            "flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40",
                                            isSelected
                                                ? "bg-primary/10 text-foreground"
                                                : "text-ink-body hover:bg-surface hover:text-foreground"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                                                isSelected
                                                    ? "border-primary bg-primary text-primary-foreground"
                                                    : "border-border-strong bg-surface text-muted-foreground"
                                            )}
                                        >
                                            {agent.full_name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="truncate font-medium">{agent.full_name}</div>
                                            {agent.email && (
                                                <div className="truncate text-xs text-muted-foreground">{agent.email}</div>
                                            )}
                                        </div>
                                        {isSelected && <Check className="h-4 w-4 shrink-0 text-primary" />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
