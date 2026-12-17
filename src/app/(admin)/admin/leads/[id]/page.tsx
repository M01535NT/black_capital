import { createAdminClient } from "@/lib/supabase/admin";
import { canAccessAgentScopedResource, requireAdminSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Mail, Phone, Calendar, Globe, Tag, FileText, Clock, ListChecks, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { LeadActions } from "./lead-actions";
import { LeadTasks } from "./lead-tasks";
import { adminBadgeAccentClass, adminBadgeClass, adminBadgeMutedClass, adminCardClass } from "@/components/admin/admin-ui";
import { isPlaceholderEmail } from "@/lib/document-access";

export const revalidate = 0;

export default async function LeadDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const profile = await requireAdminSession();
    const { id } = await params;
    const supabase = createAdminClient();

    const { data: lead, error } = await supabase
        .from("leads")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !lead) {
        notFound();
    }
    if (!canAccessAgentScopedResource(profile, lead.assigned_agent_id)) {
        notFound();
    }

    // If lead has a property_id, get property title
    let propertyTitle: string | null = null;
    if (lead.property_id) {
        const { data: prop } = await supabase
            .from("properties")
            .select("title")
            .eq("id", lead.property_id)
            .single();
        if (prop) propertyTitle = prop.title;
    }

    const [{ data: activities }, { data: tasks }, { data: documentRequests }] = await Promise.all([
        supabase
            .from("lead_activities")
            .select("id, type, title, body, metadata, created_at, actor_profile_id")
            .eq("lead_id", id)
            .order("created_at", { ascending: false })
            .limit(20),
        supabase
            .from("lead_tasks")
            .select("id, title, description, due_at, priority, status, completed_at, created_at")
            .eq("lead_id", id)
            .order("created_at", { ascending: false }),
        supabase
            .from("document_access_requests")
            .select("id, property_id, document_label, document_type, status, created_at, verified_at, delivered_at, properties(title, slug)")
            .eq("lead_id", id)
            .order("created_at", { ascending: false })
            .limit(20),
    ]);

    const statusMap: Record<string, { label: string; color: string }> = {
        new: { label: "Nuevo", color: adminBadgeAccentClass },
        contacted: { label: "Contactado", color: adminBadgeClass },
        qualified: { label: "Calificado", color: adminBadgeClass },
        lost: { label: "Perdido", color: adminBadgeMutedClass },
        won: { label: "Ganado", color: adminBadgeAccentClass },
    };

    const sourceLabels: Record<string, string> = {
        organic: "Orgánico",
        campaign: "Campaña",
        referral: "Referido",
        other: "Otro",
        brochure: "Documentos",
        landing_luxury: "Landing Luxury",
        landing_business: "Landing Business",
        landing_industrial: "Landing Industrial",
    };

    const hasEmail = !isPlaceholderEmail(lead.email);
    const phoneDigits = (lead.phone || "").replace(/[^0-9]/g, "");
    const whatsappHref = phoneDigits ? `https://wa.me/${phoneDigits}` : null;

    return (
        <div className="mx-auto w-full max-w-4xl space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/admin/leads" aria-label="Volver a leads">
                        <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">{lead.full_name}</h1>
                        <p className="text-sm text-muted-foreground">
                            Registrado {new Date(lead.created_at).toLocaleDateString("es-MX", { dateStyle: "long" })}
                        </p>
                    </div>
                </div>
                <LeadActions leadId={lead.id} currentStatus={lead.status} />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Main Info */}
                <div className="space-y-6 lg:col-span-2">
                    {/* Contact Card */}
                    <div className={`${adminCardClass} space-y-4 p-6`}>
                        <h2 className="text-sm font-medium text-foreground">Información de contacto</h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {hasEmail ? (
                                <a href={`mailto:${lead.email}`}
                                    className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                >
                                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Correo</p>
                                        <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">{lead.email}</p>
                                    </div>
                                </a>
                            ) : (
                                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5">
                                    <Mail className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Correo</p>
                                        <p className="text-sm font-medium text-ink-tertiary">Sin correo registrado</p>
                                    </div>
                                </div>
                            )}
                            {whatsappHref ? (
                                <a href={whatsappHref}
                                    target="_blank" rel="noopener noreferrer"
                                    className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                >
                                    <Phone className="h-5 w-5 shrink-0 text-primary" />
                                    <div className="min-w-0">
                                        <p className="text-xs text-muted-foreground">Teléfono / WhatsApp</p>
                                        <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">{lead.phone}</p>
                                    </div>
                                </a>
                            ) : (
                                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5">
                                    <Phone className="h-5 w-5 shrink-0 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Teléfono / WhatsApp</p>
                                        <p className="text-sm font-medium text-ink-tertiary">Sin teléfono</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Status + Source */}
                    <div className={`${adminCardClass} space-y-4 p-6`}>
                        <h2 className="text-sm font-medium text-foreground">Detalles del lead</h2>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <p className="text-xs text-muted-foreground">Estado actual</p>
                                <Badge variant="outline" className={(statusMap[lead.status] || {}).color || adminBadgeMutedClass}>
                                    {(statusMap[lead.status] || {}).label || lead.status}
                                </Badge>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-xs text-muted-foreground">Origen</p>
                                <div className="flex items-center gap-2 text-sm text-ink-body">
                                    <Globe className="h-4 w-4 text-muted-foreground" />
                                    {sourceLabels[lead.source] || lead.source}
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-xs text-muted-foreground">Fecha de registro</p>
                                <div className="flex items-center gap-2 text-sm text-ink-body">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    {new Date(lead.created_at).toLocaleDateString("es-MX", {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <p className="text-xs text-muted-foreground">ID</p>
                                <div className="flex items-center gap-2 text-sm tabular-nums text-muted-foreground">
                                    <Tag className="h-4 w-4 text-muted-foreground" />
                                    {lead.id.slice(0, 8)}...
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Property of Interest */}
                    {propertyTitle && (
                        <div className={`${adminCardClass} space-y-3 p-6`}>
                            <h2 className="text-sm font-medium text-foreground">Propiedad de interés</h2>
                            <Link href={`/admin/properties/${lead.property_id}`}
                                className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <FileText className="h-5 w-5 shrink-0 text-primary" />
                                <span className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">{propertyTitle}</span>
                            </Link>
                        </div>
                    )}

                    <div className={`${adminCardClass} space-y-4 p-6`}>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                            <h2 className="text-sm font-medium text-foreground">Acceso documental</h2>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-xl border border-border bg-surface p-3.5">
                                <p className="text-xs text-muted-foreground">WhatsApp</p>
                                <p className="mt-1.5 text-sm font-medium text-foreground">
                                    {lead.whatsapp_verified_at ? "Verificado" : "Pendiente"}
                                </p>
                                {lead.whatsapp_verified_at && (
                                    <p className="mt-1 text-xs text-ink-tertiary">
                                        {new Date(lead.whatsapp_verified_at).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}
                                    </p>
                                )}
                            </div>
                            <div className="rounded-xl border border-border bg-surface p-3.5">
                                <p className="text-xs text-muted-foreground">NDA</p>
                                <p className="mt-1.5 text-sm font-medium text-foreground">
                                    {lead.nda_accepted_at ? "Aceptado" : "Sin aceptación"}
                                </p>
                                {lead.nda_version && <p className="mt-1 text-xs text-ink-tertiary">{lead.nda_version}</p>}
                            </div>
                            <div className="rounded-xl border border-border bg-surface p-3.5">
                                <p className="text-xs text-muted-foreground">Aviso</p>
                                <p className="mt-1.5 text-sm font-medium text-foreground">
                                    {lead.privacy_accepted ? "Aceptado" : "Sin aceptación"}
                                </p>
                                {lead.privacy_notice_version && <p className="mt-1 text-xs text-ink-tertiary">{lead.privacy_notice_version}</p>}
                            </div>
                        </div>
                    </div>

                    {documentRequests && documentRequests.length > 0 && (
                        <div className={`${adminCardClass} space-y-4 p-6`}>
                            <div className="flex items-center gap-2">
                                <LockKeyhole className="h-4 w-4 text-primary" />
                                <h2 className="text-sm font-medium text-foreground">Documentos solicitados</h2>
                            </div>
                            <div className="space-y-3">
                                {documentRequests.map((request) => {
                                    const requestProperty = Array.isArray(request.properties)
                                        ? request.properties[0]
                                        : request.properties;
                                    const requestPropertyTitle = requestProperty?.title || "Propiedad";

                                    return (
                                        <div key={request.id} className="rounded-xl border border-border bg-surface p-4">
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-foreground">{request.document_label}</p>
                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        {request.document_type} · {requestPropertyTitle}
                                                    </p>
                                                </div>
                                                <Badge variant="outline" className={request.status === "delivered" ? adminBadgeAccentClass : adminBadgeClass}>
                                                    {request.status === "pending_verification"
                                                        ? "Pendiente"
                                                        : request.status === "verified"
                                                            ? "Verificado"
                                                            : request.status === "delivered"
                                                                ? "Entregado"
                                                                : request.status}
                                                </Badge>
                                            </div>
                                            <div className="mt-3 grid gap-2 text-xs text-ink-tertiary sm:grid-cols-3">
                                                <span>Solicitud: {new Date(request.created_at).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}</span>
                                                <span>{request.verified_at ? `Validado: ${new Date(request.verified_at).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}` : "Sin validar"}</span>
                                                <span>{request.delivered_at ? `Abierto: ${new Date(request.delivered_at).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}` : "Sin apertura"}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Notes */}
                    <div className={`${adminCardClass} space-y-4 p-6`}>
                        <h2 className="text-sm font-medium text-foreground">Notas internas</h2>
                        {lead.notes ? (
                            <div className="whitespace-pre-wrap rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-ink-body">
                                {lead.notes}
                            </div>
                        ) : (
                            <p className="text-sm italic text-muted-foreground">Sin notas registradas.</p>
                        )}
                    </div>

                    <div className={`${adminCardClass} space-y-4 p-6`}>
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <h2 className="text-sm font-medium text-foreground">Timeline de actividad</h2>
                        </div>
                        {activities && activities.length > 0 ? (
                            <div className="space-y-3">
                                {activities.map((activity) => (
                                    <div key={activity.id} className="border-l border-primary/35 pl-4">
                                        <p className="text-sm font-medium text-foreground">{activity.title}</p>
                                        {activity.body && <p className="mt-1 whitespace-pre-wrap text-sm text-ink-body">{activity.body}</p>}
                                        <p className="mt-1 text-xs text-ink-tertiary">
                                            {new Date(activity.created_at).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" })}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm italic text-muted-foreground">Sin actividad registrada.</p>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className={`${adminCardClass} space-y-3 p-5`}>
                        <h2 className="text-sm font-medium text-foreground">Acciones rápidas</h2>
                        {hasEmail && (
                            <a href={`mailto:${lead.email}`}
                                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <Mail className="h-4 w-4" /> Enviar correo
                            </a>
                        )}
                        {whatsappHref && (
                            <a href={whatsappHref}
                                target="_blank" rel="noopener noreferrer"
                                className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                            >
                                <Phone className="h-4 w-4" /> Abrir WhatsApp
                            </a>
                        )}
                    </div>

                    {/* Status Change Widget */}
                    <div className={`${adminCardClass} space-y-3 p-5`}>
                        <h2 className="text-sm font-medium text-foreground">Cambiar estado</h2>
                        <LeadActions leadId={lead.id} currentStatus={lead.status} showInline />
                    </div>

                    <div className={`${adminCardClass} space-y-3 p-5`}>
                        <div className="flex items-center gap-2">
                            <ListChecks className="h-4 w-4 text-primary" />
                            <h2 className="text-sm font-medium text-foreground">Seguimiento</h2>
                        </div>
                        <LeadTasks leadId={lead.id} initialTasks={tasks || []} />
                    </div>
                </div>
            </div>
        </div>
    );
}
