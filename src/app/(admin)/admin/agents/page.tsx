import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminRole } from "@/lib/auth";
import { UserPlus, Mail, Phone, Shield, Edit, Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AdminEmptyState, AdminPageHeader, adminCardClass } from "@/components/admin/admin-ui";
import { AgentStatusToggle } from "@/components/admin/agent-status-toggle";
import { AgentDeleteButton } from "@/components/admin/agent-delete-button";
import { Button } from "@/components/ui/button";

export const revalidate = 0;

export default async function AgentsPage() {
    await requireAdminRole();
    const supabase = createAdminClient();

    const { data: agents, error } = await supabase
        .from("agents")
        .select("id, full_name, email, phone, photo_url, license_number, bio, is_active, created_at")
        .order("full_name", { ascending: true });

    if (error) {
        console.error("Error fetching agents:", error);
    }

    // Count properties per agent
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase agents query row
    const agentIds = (agents || []).map((a: any) => a.id);
    const { data: assignments } = agentIds.length > 0
        ? await supabase
            .from("property_agents")
            .select("agent_id")
            .in("agent_id", agentIds)
        : { data: [] };

    const propertyCounts = new Map<string, number>();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase property_agents row
    (assignments || []).forEach((pa: any) => {
        propertyCounts.set(pa.agent_id, (propertyCounts.get(pa.agent_id) || 0) + 1);
    });

    // Count leads won per agent
    const leadsWonCounts = new Map<string, number>();
    if (agentIds.length > 0) {
        try {
            const { data: leadsWon } = await supabase
                .from("leads")
                .select("assigned_agent_id")
                .in("assigned_agent_id", agentIds)
                .eq("status", "won");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase leads query row
            (leadsWon || []).forEach((l: any) => {
                if (l.assigned_agent_id) {
                    leadsWonCounts.set(l.assigned_agent_id, (leadsWonCounts.get(l.assigned_agent_id) || 0) + 1);
                }
            });
        } catch (e) {
            console.warn("Error fetching leads won count (column may not exist yet):", e);
        }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase agents query row
    const activeAgents = (agents || []).filter((a: any) => a.is_active);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase agents query row
    const inactiveAgents = (agents || []).filter((a: any) => !a.is_active);

    return (
        <div className="space-y-6">
            <AdminPageHeader
                eyebrow="Equipo"
                title="Equipo"
                description={`${activeAgents.length} activo${activeAgents.length !== 1 ? "s" : ""}${inactiveAgents.length > 0 ? ` · ${inactiveAgents.length} inactivo${inactiveAgents.length !== 1 ? "s" : ""}` : ""}. Administra datos de contacto, licencias y asignaciones.`}
                action={{ label: "Nuevo integrante", href: "/admin/agents/new", icon: UserPlus }}
            />

            {(!agents || agents.length === 0) ? (
                <AdminEmptyState
                    icon={UserPlus}
                    title="No hay agentes registrados"
                    description="Registra tu primer agente para empezar a asignar propiedades y leads."
                    action={{ label: "Registrar agente", href: "/admin/agents/new" }}
                />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {agents.map((agent: any) => {
                        const propsCount = propertyCounts.get(agent.id) || 0;
                        const wonCount = leadsWonCounts.get(agent.id) || 0;
                        return (
                            <div
                                key={agent.id}
                                className={`group flex flex-col p-5 transition-colors hover:border-border-hover ${adminCardClass}`}
                            >
                                <div className="mb-4 flex items-center gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-primary/10 text-xl font-semibold text-primary transition-colors group-hover:border-primary/50">
                                        {agent.photo_url ? (
                                            <Image
                                                src={agent.photo_url}
                                                alt={agent.full_name}
                                                width={56}
                                                height={56}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            agent.full_name.charAt(0).toUpperCase()
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <Link href={`/admin/agents/${agent.id}`} className="block truncate text-base font-medium text-foreground transition-colors group-hover:text-primary">
                                            {agent.full_name}
                                        </Link>
                                        {agent.license_number && (
                                            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                                                <Shield className="h-3 w-3" /> Céd. {agent.license_number}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-4 space-y-1.5">
                                    {agent.email && (
                                        <div className="flex items-center gap-2 truncate text-xs text-ink-body">
                                            <Mail className="h-3 w-3 shrink-0 text-primary" />
                                            <span className="truncate">{agent.email}</span>
                                        </div>
                                    )}
                                    {agent.phone && (
                                        <div className="flex items-center gap-2 text-xs text-ink-body">
                                            <Phone className="h-3 w-3 shrink-0 text-primary" />
                                            <span>{agent.phone}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="mb-4 grid grid-cols-2 gap-2">
                                    <div className="rounded-xl border border-border bg-surface p-2.5 text-center">
                                        <p className="text-lg font-semibold tabular-nums text-primary">{propsCount}</p>
                                        <p className="text-xs text-muted-foreground">Propiedades</p>
                                    </div>
                                    <div className="rounded-xl border border-border bg-surface p-2.5 text-center">
                                        <p className="text-lg font-semibold tabular-nums text-primary">{wonCount}</p>
                                        <p className="text-xs text-muted-foreground">Cierres</p>
                                    </div>
                                </div>
                                <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
                                    <div className="flex items-center gap-2">
                                        <span className={`h-2 w-2 rounded-full ${agent.is_active ? "bg-success" : "bg-border-hover"}`} />
                                        <span className="text-xs text-muted-foreground">{agent.is_active ? "Activo" : "Inactivo"}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <AgentStatusToggle agentId={agent.id} initialActive={!!agent.is_active} compact />
                                        <Link href={`/admin/agents/${agent.id}`} aria-label={`Ver detalle de ${agent.full_name}`}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-primary">
                                                <Eye className="h-3.5 w-3.5" />
                                            </Button>
                                        </Link>
                                        <Link href={`/admin/agents/${agent.id}/edit`} aria-label={`Editar a ${agent.full_name}`}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-primary">
                                                <Edit className="h-3.5 w-3.5" />
                                            </Button>
                                        </Link>
                                        {!agent.is_active && (
                                            <AgentDeleteButton agentId={agent.id} agentName={agent.full_name} compact />
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
