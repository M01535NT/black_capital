"use client";

import { useState, useMemo, useCallback } from "react";
import { DataTable } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, BellRing, Clock, PlusCircle, Loader2, X, Check, ChevronDown, Users, Columns3, Table2, Trash2, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { cn } from "@/lib/utils";
import { AdminEmptyState, AdminPageHeader, adminBadgeAccentClass, adminBadgeClass, adminBadgeMutedClass, adminCardClass } from "@/components/admin/admin-ui";

interface Lead {
    id: string;
    full_name: string;
    email: string;
    phone: string;
    source: string;
    status: string;
    assigned_agent_id?: string | null;
    created_at: string;
    pending_tasks?: number;
    overdue_tasks?: number;
    due_today_tasks?: number;
    last_activity_at?: string | null;
}

interface Agent {
    id: string;
    full_name: string;
}

interface LeadsPageClientProps {
    leads: Lead[];
    agents: Agent[];
    isAdmin: boolean;
    supabaseError?: string | null;
}

const STATUS_OPTIONS = [
    { value: "new", label: "Nuevo", color: adminBadgeAccentClass, dot: "bg-primary" },
    { value: "contacted", label: "Contactado", color: adminBadgeClass, dot: "bg-foreground/60" },
    { value: "qualified", label: "Calificado", color: adminBadgeClass, dot: "bg-foreground/60" },
    { value: "lost", label: "Perdido", color: adminBadgeMutedClass, dot: "bg-border-hover" },
    { value: "won", label: "Ganado", color: adminBadgeAccentClass, dot: "bg-success" },
];

const sourceLabels: Record<string, string> = {
    organic: "Orgánico",
    campaign: "Campaña",
    referral: "Referido",
    other: "Otro",
    brochure: "Documentos",
    landing_luxury: "Luxury",
    landing_business: "Business",
    landing_industrial: "Industrial",
};

function getLeadAttention(lead: Lead) {
    const lastActivity = lead.last_activity_at ? new Date(lead.last_activity_at) : null;
    const createdAt = new Date(lead.created_at);
    const reference = lastActivity || createdAt;
    const daysWithoutFollowUp = Math.floor((Date.now() - reference.getTime()) / 86_400_000);
    return {
        isOverdue: (lead.overdue_tasks || 0) > 0,
        dueToday: (lead.due_today_tasks || 0) > 0,
        stale: lead.status !== "won" && lead.status !== "lost" && daysWithoutFollowUp >= 3,
        daysWithoutFollowUp,
    };
}

function StatusCell({ lead, onChange }: { lead: Lead; onChange: (id: string, status: string) => void }) {
    const [open, setOpen] = useState(false);
    const current = STATUS_OPTIONS.find(s => s.value === lead.status) || STATUS_OPTIONS[0];

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={cn(
                    "flex items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    current.color
                )}
            >
                {current.label}
                <ChevronDown className="h-3 w-3" />
            </button>
            {open && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
                    <div className="absolute left-0 top-full z-20 mt-1.5 min-w-[160px] overflow-hidden rounded-xl border border-border-strong bg-card p-1 shadow-2xl">
                        {STATUS_OPTIONS.map((opt) => (
                            <button
                                type="button"
                                key={opt.value}
                                onClick={() => {
                                    onChange(lead.id, opt.value);
                                    setOpen(false);
                                }}
                                className={cn(
                                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors",
                                    opt.value === lead.status
                                        ? "bg-primary/10 font-medium text-primary"
                                        : "text-ink-body hover:bg-surface hover:text-foreground"
                                )}
                            >
                                <span className={cn("h-2 w-2 rounded-full", opt.dot)} />
                                {opt.label}
                                {opt.value === lead.status && <Check className="ml-auto h-3 w-3" />}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

function AgentCell({ lead, agents, onChange }: { lead: Lead; agents: Agent[]; onChange: (id: string, agentId: string | null) => void }) {
    const [open, setOpen] = useState(false);
    const assigned = agents.find(a => a.id === lead.assigned_agent_id);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={cn(
                    "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    assigned
                        ? "border-primary/25 bg-primary/10 text-primary"
                        : "border-border-strong bg-surface text-muted-foreground"
                )}
            >
                {assigned ? assigned.full_name.split(" ")[0] : "Sin asignar"}
                <ChevronDown className="h-3 w-3" />
            </button>
            {open && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
                    <div className="absolute left-0 top-full z-20 mt-1.5 min-w-[180px] overflow-hidden rounded-xl border border-border-strong bg-card p-1 shadow-2xl">
                        <button
                            type="button"
                            onClick={() => {
                                onChange(lead.id, null);
                                setOpen(false);
                            }}
                            className={cn(
                                "w-full rounded-lg px-3 py-2 text-left text-xs transition-colors",
                                !assigned ? "font-medium text-primary" : "text-ink-body hover:bg-surface hover:text-foreground"
                            )}
                        >
                            Sin asignar
                        </button>
                        <div className="my-1 border-t border-border" />
                        {agents.map((agent) => (
                            <button
                                type="button"
                                key={agent.id}
                                onClick={() => {
                                    onChange(lead.id, agent.id);
                                    setOpen(false);
                                }}
                                className={cn(
                                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors",
                                    agent.id === lead.assigned_agent_id
                                        ? "bg-primary/10 font-medium text-primary"
                                        : "text-ink-body hover:bg-surface hover:text-foreground"
                                )}
                            >
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                {agent.full_name}
                                {agent.id === lead.assigned_agent_id && <Check className="ml-auto h-3 w-3" />}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export function LeadsPageClient({ leads, agents, isAdmin, supabaseError }: LeadsPageClientProps) {
    const [data, setData] = useState<Lead[]>(leads);
    const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [deleteTargetIds, setDeleteTargetIds] = useState<string[]>([]);
    const [deletePassword, setDeletePassword] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const [editingLead, setEditingLead] = useState<Lead | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [bulkSaving, setBulkSaving] = useState(false);
    const [open, setOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        source: "organic",
        notes: "",
        status: "new",
        assigned_agent_id: "" as string | undefined,
    });
    const [error, setError] = useState("");
    const router = useRouter();

    const updateStatus = useCallback(async (id: string, status: string) => {
        // Save original status for rollback
        const originalStatus = data.find(l => l.id === id)?.status || "new";
        setData(prev => prev.map(l => l.id === id ? { ...l, status } : l));
        try {
            const res = await fetch("/api/leads", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status }),
            });
            if (!res.ok) throw new Error("Error al actualizar estado");
        } catch (err) {
            console.error(err);
            // Rollback using the snapshot
            setData(prev => prev.map(l => l.id === id ? { ...l, status: originalStatus } : l));
        }
    }, [data]);

    const updateAgent = useCallback(async (id: string, agentId: string | null) => {
        const originalAgentId = data.find(l => l.id === id)?.assigned_agent_id ?? null;
        setData(prev => prev.map(l => l.id === id ? { ...l, assigned_agent_id: agentId } : l));
        try {
            // Leads agent assignment is done via the leads API
            const res = await fetch("/api/leads", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, assigned_agent_id: agentId }),
            });
            if (!res.ok) throw new Error("Error al asignar agente");
        } catch (err) {
            console.error(err);
            setData(prev => prev.map(l => l.id === id ? { ...l, assigned_agent_id: originalAgentId } : l));
        }
    }, [data]);

    const toggleSelected = useCallback((id: string) => {
        setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    }, []);

    const toggleAllSelected = useCallback(() => {
        setSelectedIds((current) => current.length === data.length ? [] : data.map((lead) => lead.id));
    }, [data]);

    async function bulkUpdate(payload: { status?: string; assigned_agent_id?: string | null }) {
        if (selectedIds.length === 0) return;
        setBulkSaving(true);
        try {
            await Promise.all(selectedIds.map((id) => fetch("/api/leads", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, ...payload }),
            }).then((res) => {
                if (!res.ok) throw new Error("No se pudo actualizar el bloque de leads");
            })));
            setData((current) => current.map((lead) => selectedIds.includes(lead.id) ? { ...lead, ...payload } : lead));
            router.refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "No se pudo actualizar el bloque de leads");
        } finally {
            setBulkSaving(false);
        }
    }

    async function deleteLeads() {
        if (!isAdmin || deleteTargetIds.length === 0) return;
        setDeleting(true);
        setDeleteError("");
        try {
            const res = await fetch("/api/leads", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ids: deleteTargetIds, password: deletePassword }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json.error || "No se pudieron eliminar los leads");
            const deletedIds = (json.deletedIds || deleteTargetIds) as string[];
            setData((current) => current.filter((lead) => !deletedIds.includes(lead.id)));
            setSelectedIds((current) => current.filter((id) => !deletedIds.includes(id)));
            setDeleteTargetIds([]);
            setDeletePassword("");
            router.refresh();
        } catch (err) {
            setDeleteError(err instanceof Error ? err.message : "No se pudieron eliminar los leads");
        } finally {
            setDeleting(false);
        }
    }

    async function updateLeadDetails(leadId: string, payload: Partial<Lead> & { notes?: string }) {
        const res = await fetch("/api/leads", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: leadId, ...payload }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || "No se pudo actualizar el lead");
        setData((current) => current.map((lead) => lead.id === leadId ? { ...lead, ...payload } : lead));
        setEditingLead(null);
        router.refresh();
    }

    const columns = useMemo<ColumnDef<Lead>[]>(() => [
        {
            id: "select",
            header: () => (
                <input
                    type="checkbox"
                    checked={data.length > 0 && selectedIds.length === data.length}
                    onChange={toggleAllSelected}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                    aria-label="Seleccionar todos"
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    checked={selectedIds.includes(row.original.id)}
                    onChange={() => toggleSelected(row.original.id)}
                    className="h-4 w-4 accent-[var(--color-accent)]"
                    aria-label={`Seleccionar ${row.original.full_name}`}
                />
            ),
        },
        {
            accessorKey: "full_name",
            header: "Nombre",
            cell: ({ row }) => (
                <Link href={`/admin/leads/${row.original.id}`} className="text-sm font-medium text-foreground transition-colors hover:text-primary">
                    {row.getValue("full_name")}
                </Link>
            ),
        },
        {
            accessorKey: "email",
            header: "Correo",
            cell: ({ row }) => <span className="text-sm text-ink-body">{row.getValue("email")}</span>,
        },
        {
            accessorKey: "phone",
            header: "Teléfono",
            cell: ({ row }) => <span className="text-sm text-ink-body">{row.getValue("phone")}</span>,
        },
        {
            accessorKey: "source",
            header: "Origen",
            cell: ({ row }) => {
                const source = row.getValue("source") as string;
                return <div className="text-sm capitalize text-ink-body">{sourceLabels[source] || source}</div>;
            },
        },
        {
            accessorKey: "status",
            header: "Estado",
            cell: ({ row }) => <StatusCell lead={row.original} onChange={updateStatus} />,
        },
        {
            id: "assigned_agent",
            header: "Asesor",
            cell: ({ row }) => <AgentCell lead={row.original} agents={agents} onChange={updateAgent} />,
        },
        {
            id: "attention",
            header: "Atención",
            cell: ({ row }) => {
                const attention = getLeadAttention(row.original);
                if (attention.isOverdue) return <span className="text-xs font-medium text-destructive">Tarea vencida</span>;
                if (attention.dueToday) return <span className="text-xs font-medium text-primary">Vence hoy</span>;
                if (attention.stale) return <span className="text-xs text-muted-foreground">Sin seguimiento {attention.daysWithoutFollowUp}d</span>;
                return <span className="text-xs text-ink-tertiary">Al día</span>;
            },
        },
        {
            accessorKey: "created_at",
            header: () => <div className="text-right">Fecha</div>,
            cell: ({ row }) => {
                const dateStr = row.getValue("created_at") as string;
                const date = new Date(dateStr);
                const formatted = new Intl.DateTimeFormat("es-MX", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }).format(date);
                return <div className="text-right text-sm tabular-nums text-muted-foreground">{formatted}</div>;
            },
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => isAdmin ? (
                <button
                    type="button"
                    onClick={() => {
                        setDeleteTargetIds([row.original.id]);
                        setDeleteError("");
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive transition-colors hover:bg-destructive/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    aria-label={`Eliminar ${row.original.full_name}`}
                >
                    <Trash2 className="h-3.5 w-3.5" />
                </button>
            ) : null,
        },
    ], [agents, data.length, isAdmin, selectedIds, toggleAllSelected, toggleSelected, updateStatus, updateAgent]);

    const attentionLeads = useMemo(() => {
        return data.filter((lead) => {
            const attention = getLeadAttention(lead);
            return attention.isOverdue || attention.dueToday || attention.stale || !lead.assigned_agent_id;
        });
    }, [data]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (!form.full_name || !form.email || !form.phone) {
            setError("Todos los campos marcados son obligatorios.");
            return;
        }

        setSubmitting(true);
        try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any -- form payload, validated by zod schema
            const payload: any = {
                full_name: form.full_name,
                email: form.email,
                phone: form.phone,
                source: form.source,
                notes: form.notes || null,
                status: form.status,
                privacy_accepted: true,
            };
            if (form.assigned_agent_id) {
                payload.assigned_agent_id = form.assigned_agent_id;
            }
            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.error || "Error al registrar lead");
            }

            const json = await res.json();
            // Add new lead to local state immediately (no page refresh needed)
            setData(prev => [json.lead, ...prev]);

            setOpen(false);
            setForm({ full_name: "", email: "", phone: "", source: "organic", notes: "", status: "new", assigned_agent_id: undefined });
            router.refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al registrar");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <>
            <div className="space-y-6">
                <AdminPageHeader
                    eyebrow="Comercial"
                    title="Leads"
                    description="Administra contactos, estado de seguimiento y asignación de asesores."
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex rounded-full border border-border bg-card p-1">
                        <button
                            type="button"
                            onClick={() => setViewMode("kanban")}
                            className={cn(
                                "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                viewMode === "kanban" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Columns3 className="h-4 w-4" />
                            Pipeline
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode("table")}
                            className={cn(
                                "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                viewMode === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Table2 className="h-4 w-4" />
                            Tabla
                        </button>
                    </div>
                    <Button onClick={() => setOpen(true)} className="shrink-0 px-6">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Registrar lead
                    </Button>
                </div>

                {attentionLeads.length > 0 && (
                    <div className="grid gap-3 lg:grid-cols-3">
                        <AttentionSummary
                            icon={AlertTriangle}
                            label="Tareas vencidas"
                            value={data.filter((lead) => (lead.overdue_tasks || 0) > 0).length}
                            tone="red"
                        />
                        <AttentionSummary
                            icon={Clock}
                            label="Vencen hoy"
                            value={data.filter((lead) => (lead.due_today_tasks || 0) > 0).length}
                            tone="gold"
                        />
                        <AttentionSummary
                            icon={BellRing}
                            label="Sin seguimiento"
                            value={data.filter((lead) => getLeadAttention(lead).stale).length}
                            tone="muted"
                        />
                    </div>
                )}

                {data.length === 0 ? (
                    <>
                        <AdminEmptyState
                            icon={Users}
                            title="No hay leads registrados"
                            description="Registra tu primer lead para empezar a gestionar el embudo comercial."
                        />
                        {supabaseError && (
                            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                                Error de conexión: {supabaseError}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <BulkLeadActions
                            agents={agents}
                            count={selectedIds.length}
                            isAdmin={isAdmin}
                            saving={bulkSaving}
                            onClear={() => setSelectedIds([])}
                            onEdit={() => {
                                const lead = data.find((item) => item.id === selectedIds[0]);
                                if (lead) setEditingLead(lead);
                            }}
                            onStatusChange={(status) => bulkUpdate({ status })}
                            onAgentChange={(agentId) => bulkUpdate({ assigned_agent_id: agentId })}
                            onDelete={() => {
                                setDeleteTargetIds(selectedIds);
                                setDeleteError("");
                            }}
                        />
                        {viewMode === "kanban" ? (
                            <LeadKanban
                                leads={data}
                                agents={agents}
                                selectedIds={selectedIds}
                                onToggleSelected={toggleSelected}
                                onEdit={setEditingLead}
                            />
                        ) : (
                            <div className={`${adminCardClass} overflow-hidden`}>
                            <DataTable
                                columns={columns}
                                data={data}
                                searchPlaceholder="Buscar por nombre o correo..."
                                searchFields={["full_name", "email"]}
                                filters={[
                                    { id: "source", label: "Origen", options: ["organic", "campaign", "referral", "other", "landing_luxury", "landing_business", "landing_industrial"] },
                                    { id: "status", label: "Estado", options: ["new", "contacted", "qualified", "lost", "won"] },
                                ]}
                            />
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Modal */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl">
                        <div className="flex items-center justify-between border-b border-border p-4">
                            <h3 className="text-base font-medium text-foreground">Registrar lead</h3>
                            <button
                                type="button"
                                aria-label="Cerrar diálogo"
                                onClick={() => setOpen(false)}
                                className="rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 p-4">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Nombre completo *</label>
                                <Input
                                    placeholder="Ej. Juan Pérez"
                                    value={form.full_name}
                                    onChange={e => setForm(prev => ({ ...prev, full_name: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Correo electrónico *</label>
                                <Input
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    value={form.email}
                                    onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Teléfono *</label>
                                <Input
                                    placeholder="+52 555 123 4567"
                                    value={form.phone}
                                    onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Origen</label>
                                <select
                                    value={form.source}
                                    onChange={e => setForm(prev => ({ ...prev, source: e.target.value }))}
                                    className="flex h-10 w-full rounded-xl border border-border-strong bg-surface px-3 py-2 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                >
                                    <option className="bg-card text-foreground" value="organic">Orgánico</option>
                                    <option className="bg-card text-foreground" value="campaign">Campaña</option>
                                    <option className="bg-card text-foreground" value="referral">Referido</option>
                                    <option className="bg-card text-foreground" value="other">Otro</option>
                                    <option className="bg-card text-foreground" value="landing_luxury">Landing Luxury</option>
                                    <option className="bg-card text-foreground" value="landing_business">Landing Business</option>
                                    <option className="bg-card text-foreground" value="landing_industrial">Landing Industrial</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Estado</label>
                                <select
                                    value={form.status}
                                    onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))}
                                    className="flex h-10 w-full rounded-xl border border-border-strong bg-surface px-3 py-2 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                >
                                    <option className="bg-card text-foreground" value="new">Nuevo</option>
                                    <option className="bg-card text-foreground" value="contacted">Contactado</option>
                                    <option className="bg-card text-foreground" value="qualified">Calificado</option>
                                    <option className="bg-card text-foreground" value="won">Ganado</option>
                                    <option className="bg-card text-foreground" value="lost">Perdido</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Asesor asignado</label>
                                <select
                                    value={form.assigned_agent_id || ""}
                                    onChange={e => setForm(prev => ({ ...prev, assigned_agent_id: e.target.value || undefined }))}
                                    className="flex h-10 w-full rounded-xl border border-border-strong bg-surface px-3 py-2 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                >
                                    <option className="bg-card text-foreground" value="">Sin asignar</option>
                                    {agents.map(agent => (
                                        <option className="bg-card text-foreground" key={agent.id} value={agent.id}>{agent.full_name}</option>
                                    ))}
                                    {agents.length === 0 && <option className="bg-card text-foreground" disabled>No hay agentes activos</option>}
                                </select>
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-ink-body">Notas</label>
                                <Textarea
                                    placeholder="Comentarios adicionales..."
                                    value={form.notes}
                                    onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                                    className="h-20"
                                />
                            </div>

                            {error && (
                                <p className="text-sm text-destructive">{error}</p>
                            )}

                            <div className="flex gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
                                    Cancelar
                                </Button>
                                <Button type="submit" disabled={submitting} className="flex-1">
                                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Guardar lead"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {deleteTargetIds.length > 0 && (
                <ConfirmDeleteLeadsDialog
                    count={deleteTargetIds.length}
                    password={deletePassword}
                    error={deleteError}
                    deleting={deleting}
                    onPasswordChange={setDeletePassword}
                    onCancel={() => {
                        setDeleteTargetIds([]);
                        setDeletePassword("");
                        setDeleteError("");
                    }}
                    onConfirm={deleteLeads}
                />
            )}

            {editingLead && (
                <LeadEditDialog
                    lead={editingLead}
                    agents={agents}
                    isAdmin={isAdmin}
                    onCancel={() => setEditingLead(null)}
                    onDelete={() => {
                        setDeleteTargetIds([editingLead.id]);
                        setDeleteError("");
                    }}
                    onSave={updateLeadDetails}
                />
            )}
        </>
    );
}

function BulkLeadActions({
    agents,
    count,
    isAdmin,
    saving,
    onClear,
    onEdit,
    onStatusChange,
    onAgentChange,
    onDelete,
}: {
    agents: Agent[];
    count: number;
    isAdmin: boolean;
    saving: boolean;
    onClear: () => void;
    onEdit: () => void;
    onStatusChange: (status: string) => void;
    onAgentChange: (agentId: string | null) => void;
    onDelete: () => void;
}) {
    if (count === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/25 bg-primary/5 p-4">
            <span className="text-xs font-medium text-primary tabular-nums">
                {count} seleccionado{count !== 1 ? "s" : ""}
            </span>
            <select
                disabled={saving}
                onChange={(event) => {
                    if (event.target.value) onStatusChange(event.target.value);
                    event.currentTarget.value = "";
                }}
                className="h-9 rounded-full border border-border-strong bg-surface px-3 text-xs text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                defaultValue=""
            >
                <option className="bg-card text-foreground" value="">Cambiar estado</option>
                {STATUS_OPTIONS.map((option) => (
                    <option className="bg-card text-foreground" key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            {isAdmin && (
                <select
                    disabled={saving}
                    onChange={(event) => {
                        if (!event.target.value) return;
                        onAgentChange(event.target.value === "__none" ? null : event.target.value);
                        event.currentTarget.value = "";
                    }}
                    className="h-9 rounded-full border border-border-strong bg-surface px-3 text-xs text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    defaultValue=""
                >
                    <option className="bg-card text-foreground" value="">Reasignar agente</option>
                    <option className="bg-card text-foreground" value="__none">Sin asignar</option>
                    {agents.map((agent) => (
                        <option className="bg-card text-foreground" key={agent.id} value={agent.id}>{agent.full_name}</option>
                    ))}
                </select>
            )}
            <button type="button" onClick={onClear} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                Limpiar selección
            </button>
            {count === 1 && (
                <Button type="button" variant="outline" size="sm" onClick={onEdit} disabled={saving}>
                    Editar
                </Button>
            )}
            {isAdmin && (
                <Button type="button" variant="outline" size="sm" onClick={onDelete} disabled={saving} className="ml-auto border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20">
                    <Trash2 className="mr-2 h-3.5 w-3.5" />
                    Eliminar bloque
                </Button>
            )}
        </div>
    );
}

function LeadEditDialog({
    lead,
    agents,
    isAdmin,
    onCancel,
    onDelete,
    onSave,
}: {
    lead: Lead;
    agents: Agent[];
    isAdmin: boolean;
    onCancel: () => void;
    onDelete: () => void;
    onSave: (leadId: string, payload: Partial<Lead> & { notes?: string }) => Promise<void>;
}) {
    const [form, setForm] = useState({
        full_name: lead.full_name || "",
        email: lead.email || "",
        phone: lead.phone || "",
        source: lead.source || "organic",
        status: lead.status || "new",
        assigned_agent_id: lead.assigned_agent_id || "",
        notes: "",
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function submit(event: React.FormEvent) {
        event.preventDefault();
        setSaving(true);
        setError("");
        try {
            await onSave(lead.id, {
                full_name: form.full_name,
                email: form.email,
                phone: form.phone,
                source: form.source,
                status: form.status,
                assigned_agent_id: form.assigned_agent_id || null,
                notes: form.notes,
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : "No se pudo guardar el lead");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-border p-4">
                    <h3 className="text-base font-medium text-foreground">Editar lead</h3>
                    <button
                        type="button"
                        aria-label="Cerrar diálogo"
                        onClick={onCancel}
                        className="rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <form onSubmit={submit} className="space-y-4 p-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="space-y-1.5 sm:col-span-2">
                            <span className="text-sm font-medium text-ink-body">Nombre completo</span>
                            <Input value={form.full_name} onChange={(event) => setForm((prev) => ({ ...prev, full_name: event.target.value }))} />
                        </label>
                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-ink-body">Correo</span>
                            <Input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
                        </label>
                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-ink-body">Teléfono</span>
                            <Input value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
                        </label>
                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-ink-body">Estado</span>
                            <select
                                value={form.status}
                                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                                className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                            >
                                {STATUS_OPTIONS.map((option) => <option className="bg-card text-foreground" key={option.value} value={option.value}>{option.label}</option>)}
                            </select>
                        </label>
                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-ink-body">Origen</span>
                            <select
                                value={form.source}
                                onChange={(event) => setForm((prev) => ({ ...prev, source: event.target.value }))}
                                className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                            >
                                {Object.entries(sourceLabels).map(([value, label]) => <option className="bg-card text-foreground" key={value} value={value}>{label}</option>)}
                            </select>
                        </label>
                        <label className="space-y-1.5 sm:col-span-2">
                            <span className="text-sm font-medium text-ink-body">Agente asignado</span>
                            <select
                                value={form.assigned_agent_id}
                                onChange={(event) => setForm((prev) => ({ ...prev, assigned_agent_id: event.target.value }))}
                                className="h-10 w-full rounded-xl border border-border-strong bg-surface px-3 text-sm text-foreground transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                            >
                                <option className="bg-card text-foreground" value="">Sin asignar</option>
                                {agents.map((agent) => <option className="bg-card text-foreground" key={agent.id} value={agent.id}>{agent.full_name}</option>)}
                                {agents.length === 0 && <option className="bg-card text-foreground" disabled>No hay agentes activos</option>}
                            </select>
                        </label>
                        <label className="space-y-1.5 sm:col-span-2">
                            <span className="text-sm font-medium text-ink-body">Nueva nota</span>
                            <Textarea value={form.notes} onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))} placeholder="Agregar nota de seguimiento..." className="h-20" />
                        </label>
                    </div>
                    {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
                    <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                        {isAdmin && (
                            <Button type="button" variant="outline" onClick={onDelete} disabled={saving} className="border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar
                            </Button>
                        )}
                        <Button type="button" variant="outline" onClick={onCancel} disabled={saving} className="ml-auto">
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={saving}>
                            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Guardar cambios
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function ConfirmDeleteLeadsDialog({
    count,
    password,
    error,
    deleting,
    onPasswordChange,
    onCancel,
    onConfirm,
}: {
    count: number;
    password: string;
    error: string;
    deleting: boolean;
    onPasswordChange: (value: string) => void;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-destructive/30 bg-card shadow-2xl">
                <div className="border-b border-border p-5">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 text-destructive">
                            <ShieldAlert className="h-5 w-5" />
                        </span>
                        <div>
                            <h3 className="text-base font-medium text-foreground">Confirmar eliminación</h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Se eliminar{count === 1 ? "á" : "án"} {count} lead{count !== 1 ? "s" : ""}. Esta acción no se puede deshacer.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="space-y-4 p-5">
                    <label className="block space-y-2">
                        <span className="text-sm font-medium text-ink-body">Contraseña de administrador</span>
                        <Input
                            type="password"
                            value={password}
                            onChange={(event) => onPasswordChange(event.target.value)}
                            placeholder="Confirma tu contraseña"
                        />
                    </label>
                    {error && <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
                    <div className="flex gap-2">
                        <Button type="button" variant="outline" onClick={onCancel} disabled={deleting} className="flex-1">
                            Cancelar
                        </Button>
                        <Button type="button" variant="destructive" onClick={onConfirm} disabled={deleting || !password} className="flex-1">
                            {deleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
                            Eliminar
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AttentionSummary({
    icon: Icon,
    label,
    value,
    tone,
}: {
    icon: typeof AlertTriangle;
    label: string;
    value: number;
    tone: "red" | "gold" | "muted";
}) {
    return (
        <div className={cn(
            "flex items-center justify-between rounded-2xl border p-4",
            tone === "red" && "border-destructive/30 bg-destructive/10 text-destructive",
            tone === "gold" && "border-primary/25 bg-primary/10 text-primary",
            tone === "muted" && "border-border bg-card text-muted-foreground",
        )}>
            <div className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium">{label}</span>
            </div>
            <span className="text-2xl font-semibold tabular-nums text-foreground">{value}</span>
        </div>
    );
}

function LeadKanban({
    leads,
    agents,
    selectedIds,
    onToggleSelected,
    onEdit,
}: {
    leads: Lead[];
    agents: Agent[];
    selectedIds: string[];
    onToggleSelected: (id: string) => void;
    onEdit: (lead: Lead) => void;
}) {
    return (
        <>
        <div className="-mx-3 mb-3 flex gap-2 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 xl:hidden">
            {STATUS_OPTIONS.map((status) => {
                const items = leads.filter((lead) => lead.status === status.value);
                return (
                    <a
                        key={status.value}
                        href={`#lead-column-${status.value}`}
                        className="shrink-0 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-body"
                    >
                        {status.label}
                        <span className="ml-2 font-semibold tabular-nums text-primary">{items.length}</span>
                    </a>
                );
            })}
        </div>
        <div className="-mx-3 grid auto-cols-[minmax(280px,86vw)] grid-flow-col gap-4 overflow-x-auto px-3 pb-1 [scroll-snap-type:x_mandatory] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:auto-cols-[minmax(320px,46vw)] sm:px-6 lg:auto-cols-[minmax(340px,32vw)] xl:mx-0 xl:grid-flow-row xl:grid-cols-5 xl:auto-cols-auto xl:overflow-visible xl:px-0 xl:pb-0 xl:[scroll-snap-type:none]">
            {STATUS_OPTIONS.map((status) => {
                const items = leads.filter((lead) => lead.status === status.value);
                return (
                    <section id={`lead-column-${status.value}`} key={status.value} className={`${adminCardClass} min-h-[360px] overflow-hidden [scroll-snap-align:start]`}>
                        <div className="flex items-center justify-between border-b border-border px-4 py-3">
                            <div className="flex items-center gap-2">
                                <span className={cn("h-2.5 w-2.5 rounded-full", status.dot)} />
                                <h2 className="text-xs font-medium text-foreground">{status.label}</h2>
                            </div>
                            <span className="text-xs tabular-nums text-muted-foreground">{items.length}</span>
                        </div>
                        <div className="space-y-3 p-3">
                            {items.map((lead) => {
                                const assigned = agents.find((agent) => agent.id === lead.assigned_agent_id);
                                return (
                                    <article key={lead.id} onClick={() => onEdit(lead)} className="cursor-pointer rounded-xl border border-border bg-surface p-3 transition-colors hover:border-border-hover">
                                        <div className="flex items-start justify-between gap-2">
                                            <button type="button" className="block text-left text-sm font-medium text-foreground transition-colors hover:text-primary">
                                                {lead.full_name}
                                            </button>
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(lead.id)}
                                                onClick={(event) => event.stopPropagation()}
                                                onChange={() => onToggleSelected(lead.id)}
                                                className="h-4 w-4 shrink-0 accent-primary"
                                                aria-label={`Seleccionar ${lead.full_name}`}
                                            />
                                        </div>
                                        <p className="mt-1 truncate text-xs text-muted-foreground">{lead.email}</p>
                                        <LeadAttentionBadges lead={lead} />
                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <span className="truncate text-xs text-ink-tertiary">{assigned?.full_name || "Sin asignar"}</span>
                                        </div>
                                    </article>
                                );
                            })}
                            {items.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Sin leads.</p>}
                        </div>
                    </section>
                );
            })}
        </div>
        </>
    );
}

function LeadAttentionBadges({ lead }: { lead: Lead }) {
    const attention = getLeadAttention(lead);
    const badges: Array<{ label: string; className: string }> = [];
    if (attention.isOverdue) badges.push({ label: "Vencido", className: "border-destructive/30 bg-destructive/10 text-destructive" });
    if (attention.dueToday) badges.push({ label: "Hoy", className: "border-primary/25 bg-primary/10 text-primary" });
    if (!lead.assigned_agent_id) badges.push({ label: "Sin asignar", className: "border-border-strong bg-card text-muted-foreground" });
    if (attention.stale) badges.push({ label: `${attention.daysWithoutFollowUp}d sin seguimiento`, className: "border-border-strong bg-card text-muted-foreground" });
    if (badges.length === 0) return null;
    return (
        <div className="mt-3 flex flex-wrap gap-1.5">
            {badges.map((badge) => (
                <span key={badge.label} className={cn("rounded-full border px-2 py-0.5 text-xs font-medium", badge.className)}>
                    {badge.label}
                </span>
            ))}
        </div>
    );
}

