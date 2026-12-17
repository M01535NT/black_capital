import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Mail, Phone, Shield, Building2, ExternalLink, Edit } from "lucide-react";
import Link from "next/link";
import { AssignPropertiesButton } from "./assign-properties";
import Image from "next/image";
import { AgentStatusToggle } from "@/components/admin/agent-status-toggle";
import { AgentDeleteButton } from "@/components/admin/agent-delete-button";
import { adminBadgeAccentClass, adminBadgeMutedClass, adminCardClass } from "@/components/admin/admin-ui";

export const revalidate = 0;

export default async function AgentDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await requireAdminSession();
    const { id } = await params;
    const supabase = createAdminClient();

    const { data: agent, error } = await supabase
        .from("agents")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !agent) {
        notFound();
    }

    // Get assigned properties
    const { data: assignments } = await supabase
        .from("property_agents")
        .select("property_id")
        .eq("agent_id", id);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase row from property_agents join
    const propertyIds = (assignments || []).map((a: any) => a.property_id);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Supabase query result for property list
    let properties: any[] = [];
    if (propertyIds.length > 0) {
        const { data: props } = await supabase
            .from("properties")
            .select("id, slug, title, business_type, property_use, property_type, price, currency, status, cover_image")
            .in("id", propertyIds)
            .order("created_at", { ascending: false });
        if (props) properties = props;
    }

    const formatPrice = (price: number, currency: string) => {
        return new Intl.NumberFormat("es-MX", { style: "currency", currency }).format(price);
    };

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6">
            {/* Back + Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/admin/agents" aria-label="Volver al equipo">
                        <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">{agent.full_name}</h1>
                        <p className="text-sm text-muted-foreground">
                            Registrado {new Date(agent.created_at).toLocaleDateString("es-MX", { month: "long", year: "numeric" })}
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                    <AgentStatusToggle agentId={id} initialActive={!!agent.is_active} compact />
                    {!agent.is_active && (
                        <AgentDeleteButton agentId={id} agentName={agent.full_name} />
                    )}
                    <Link href={`/admin/agents/${id}/edit`}>
                        <Button variant="outline" className="gap-2">
                            <Edit className="h-4 w-4" /> Editar datos
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Agent Profile Card */}
                <div className="lg:col-span-1">
                    <div className={`${adminCardClass} space-y-5 p-6`}>
                        {/* Avatar */}
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-primary/25 bg-primary/10 text-3xl font-semibold text-primary">
                                {agent.photo_url ? (
                                    <Image
                                        src={agent.photo_url}
                                        alt={agent.full_name}
                                        width={96}
                                        height={96}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    agent.full_name.charAt(0).toUpperCase()
                                )}
                            </div>
                            <h2 className="text-xl font-medium text-foreground">{agent.full_name}</h2>
                            <Badge
                                variant="outline"
                                className={`${agent.is_active ? adminBadgeAccentClass : adminBadgeMutedClass} mt-2`}
                            >
                                {agent.is_active ? "Activo" : "Inactivo"}
                            </Badge>
                        </div>

                        {/* Contact */}
                        <div className="space-y-3 border-t border-border pt-3">
                            {agent.email && (
                                <a href={`mailto:${agent.email}`}
                                    className="flex items-center gap-3 text-sm text-ink-body transition-colors hover:text-primary"
                                >
                                    <Mail className="h-4 w-4 text-primary" />
                                    {agent.email}
                                </a>
                            )}
                            {agent.phone && (
                                <a href={`https://wa.me/${agent.phone.replace(/[^0-9]/g, "")}`}
                                    target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-3 text-sm text-ink-body transition-colors hover:text-primary"
                                >
                                    <Phone className="h-4 w-4 text-primary" />
                                    {agent.phone}
                                </a>
                            )}
                            {agent.license_number && (
                                <div className="flex items-center gap-3 text-sm text-ink-body">
                                    <Shield className="h-4 w-4 text-primary" />
                                    Cédula: {agent.license_number}
                                </div>
                            )}
                        </div>

                        {/* Bio */}
                        {agent.bio && (
                            <div className="border-t border-border pt-3">
                                <p className="text-sm leading-relaxed text-muted-foreground">{agent.bio}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Assigned Properties */}
                <div className="space-y-4 lg:col-span-2">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="flex items-center gap-2 text-lg font-medium text-foreground">
                            <Building2 className="h-5 w-5 text-primary" />
                            Inventario asignado ({properties.length})
                        </h2>
                        <AssignPropertiesButton agentId={id} assignedIds={propertyIds} />
                    </div>

                    {properties.length === 0 ? (
                        <div className={`${adminCardClass} p-8 text-center`}>
                            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                                <Building2 className="h-6 w-6 text-primary" />
                            </div>
                            <p className="mb-4 text-sm text-muted-foreground">
                                Este agente no tiene propiedades asignadas aún.
                            </p>
                            <AssignPropertiesButton agentId={id} assignedIds={propertyIds} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-3">
                            {properties.map((prop) => (
                                <Link
                                    key={prop.id}
                                    href={`/inventario/${prop.slug || prop.id}`}
                                    target="_blank"
                                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-border-hover hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                >
                                    {/* Thumbnail */}
                                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-surface">
                                        {prop.cover_image ? (
                                            <Image
                                                src={prop.cover_image}
                                                alt={prop.title || "Propiedad"}
                                                width={64}
                                                height={64}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-ink-tertiary">
                                                <Building2 className="h-5 w-5" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium text-foreground transition-colors group-hover:text-primary">
                                            {prop.title}
                                        </p>
                                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                            <Badge variant="outline" className="h-auto border-border-strong bg-surface px-2 py-0.5 text-xs text-ink-body">
                                                {prop.business_type}
                                            </Badge>
                                            <Badge variant="outline" className="h-auto border-border-strong bg-surface px-2 py-0.5 text-xs text-ink-body">
                                                {prop.property_use}
                                            </Badge>
                                            <span className="font-semibold tabular-nums text-primary">
                                                {formatPrice(prop.price, prop.currency)}
                                            </span>
                                        </div>
                                    </div>

                                    <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
