"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LayoutDashboard, LockKeyhole, Mail, MousePointer2, PanelLeftClose, PanelLeftOpen, Settings, UserCircle } from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { AdminTooltip } from "@/components/admin/admin-tooltip";
import { Logo } from "@/components/layout/Logo";

type AdminRole = "admin" | "agent";

interface NavItem {
    title: string;
    href: string;
    icon: LucideIcon;
    roles: AdminRole[];
    showBadge?: boolean;
}

const NAV_ITEMS: NavItem[] = [
    { title: "Dashboard", href: "/admin", icon: LayoutDashboard, roles: ["admin", "agent"] },
    { title: "Inventario", href: "/admin/properties", icon: Building2, roles: ["admin", "agent"] },
    { title: "Leads", href: "/admin/leads", icon: Mail, roles: ["admin", "agent"], showBadge: true },
    { title: "Equipo", href: "/admin/agents", icon: UserCircle, roles: ["admin"] },
    { title: "Configuración", href: "/admin/settings", icon: Settings, roles: ["admin"] },
    { title: "Mi cuenta", href: "/admin/account", icon: LockKeyhole, roles: ["admin", "agent"] },
];

interface AdminSidebarProps {
    userRole: AdminRole;
}

export function AdminSidebar({ userRole }: AdminSidebarProps) {
    const pathname = usePathname();
    const [newLeadsCount, setNewLeadsCount] = useState<number | null>(null);
    const [mode, setMode] = useState<"open" | "closed" | "hover">("open");
    const [hovered, setHovered] = useState(false);
    const isMounted = useRef(true);
    const inFlight = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        async function fetchNewLeads() {
            if (inFlight.current) return;
            inFlight.current = true;
            try {
                const res = await fetch("/api/leads", {
                    headers: { "Content-Type": "application/json" },
                });
                if (res.ok) {
                    const json = await res.json();
                    if (isMounted.current) setNewLeadsCount(json.newCount ?? 0);
                }
            } catch (err) {
                console.error("Error fetching new leads count:", err);
            } finally {
                inFlight.current = false;
            }
        }

        fetchNewLeads();
        const interval = setInterval(fetchNewLeads, 30000);
        return () => {
            isMounted.current = false;
            clearInterval(interval);
        };
    }, []);

    const navItems = NAV_ITEMS.filter((item) => item.roles.includes(userRole));
    const expanded = mode === "open" || (mode === "hover" && hovered);

    useEffect(() => {
        document.documentElement.style.setProperty("--admin-sidebar-width", expanded ? "256px" : "72px");
        return () => {
            document.documentElement.style.removeProperty("--admin-sidebar-width");
        };
    }, [expanded]);

    const isActive = (href: string) => {
        const basePath = href.split("?")[0];
        if (basePath === "/admin") return pathname === "/admin";
        return pathname === basePath || pathname.startsWith(`${basePath}/`);
    };

    return (
        <nav
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={cn(
                "fixed inset-y-0 left-0 z-40 hidden h-dvh shrink-0 overflow-visible border-r border-border bg-surface-subtle transition-[width] duration-200 md:block",
                expanded ? "w-64" : "w-[72px]"
            )}
        >
            <div className={cn("flex h-16 items-center justify-between gap-3 border-b border-border", expanded ? "px-5" : "justify-center px-0")}>
                {expanded ? (
                    <Logo href="/" size="sm" />
                ) : (
                    <Link
                        href="/"
                        aria-label="Black Capital - Inicio"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-card text-xs font-semibold text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        BC
                    </Link>
                )}
                {expanded && (
                    <SidebarModeControl mode={mode} onModeChange={setMode} />
                )}
            </div>
            <div className={cn("flex h-[calc(100dvh-4rem)] flex-col overflow-hidden", expanded ? "py-5" : "py-4")}>
                {!expanded && (
                    <div className="mb-4 flex justify-center">
                        <SidebarModeControl mode={mode} onModeChange={setMode} compact />
                    </div>
                )}
                <div className={cn("grid items-start gap-1 overflow-y-auto overflow-x-visible text-sm font-medium [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", expanded ? "px-3" : "justify-items-center px-0")}>
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        const showBadge = item.showBadge && newLeadsCount !== null && newLeadsCount > 0;
                        const title =
                            userRole === "agent"
                                ? (item.title === "Inventario" ? "Mis propiedades" : item.title === "Leads" ? "Mis leads" : item.title)
                                : item.title;

                        const link = (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-label={title}
                                className={cn(
                                    "flex min-h-11 items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                    !expanded && "h-11 w-11 justify-center px-0",
                                    active
                                        ? "border-primary/30 bg-primary text-primary-foreground"
                                        : "hover:border-border hover:bg-surface hover:text-foreground"
                                )}
                            >
                                <item.icon className={cn("h-4 w-4 shrink-0", active ? "text-primary-foreground" : "text-ink-tertiary")} />
                                {expanded && <span className="flex-1 truncate">{title}</span>}
                                {showBadge && expanded && (
                                    <span
                                        className={cn(
                                            "min-w-[20px] rounded-full px-1.5 py-0.5 text-center text-xs font-semibold tabular-nums",
                                            active
                                                ? "bg-primary-foreground/15 text-primary-foreground"
                                                : "bg-primary text-primary-foreground"
                                        )}
                                    >
                                        {newLeadsCount}
                                    </span>
                                )}
                            </Link>
                        );

                        return expanded ? link : (
                            <AdminTooltip key={item.href} label={title}>
                                {link}
                            </AdminTooltip>
                        );
                    })}
                </div>
                <div className={cn("mt-auto pt-4", expanded ? "px-3" : "flex justify-center px-0")}>
                    <AdminLogoutButton compact={!expanded} />
                </div>
            </div>
        </nav>
    );
}

function SidebarModeControl({
    mode,
    onModeChange,
    compact = false,
}: {
    mode: "open" | "closed" | "hover";
    onModeChange: (mode: "open" | "closed" | "hover") => void;
    compact?: boolean;
}) {
    const options = [
        { value: "open" as const, label: "Mantener abierto", icon: PanelLeftOpen },
        { value: "closed" as const, label: "Mantener cerrado", icon: PanelLeftClose },
        { value: "hover" as const, label: "Abrir al pasar cursor", icon: MousePointer2 },
    ];

    return (
        <div className={cn("flex items-center gap-1 rounded-full border border-border bg-card p-1", compact && "w-11 flex-col rounded-2xl border-transparent bg-transparent p-0")}>
            {options.map((option) => {
                const Icon = option.icon;
                return (
                    <AdminTooltip key={option.value} label={option.label}>
                        <button
                            type="button"
                            onClick={() => onModeChange(option.value)}
                            aria-label={option.label}
                            className={cn(
                                "flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                                compact && "h-9 w-9",
                                mode === option.value && "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground"
                            )}
                        >
                            <Icon className="h-3.5 w-3.5" />
                        </button>
                    </AdminTooltip>
                );
            })}
        </div>
    );
}

