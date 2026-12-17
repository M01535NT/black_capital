import { Logo } from "@/components/layout/Logo";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { AdminTopbarActions } from "@/components/admin/topbar-actions";
import { AdminBackButton } from "@/components/admin/admin-back-button";
import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { AdminPublicLinksMenu } from "@/components/admin/admin-public-links-menu";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerTrigger,
} from "@/components/ui/drawer";
import Link from "next/link";
import { requireAdminSession } from "@/lib/auth";

const ADMIN_NAV_ITEMS = [
    { title: "Dashboard", href: "/admin" },
    { title: "Inventario", href: "/admin/properties" },
    { title: "Leads", href: "/admin/leads" },
    { title: "Mi cuenta", href: "/admin/account" },
];

const ADMIN_ONLY_ITEMS = [
    { title: "Equipo", href: "/admin/agents" },
    { title: "Configuración", href: "/admin/settings" },
];

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const profile = await requireAdminSession();

    const mobileNavItems = profile.role === "admin"
        ? [...ADMIN_NAV_ITEMS, ...ADMIN_ONLY_ITEMS]
        : ADMIN_NAV_ITEMS.map((item) => ({
            ...item,
            title:
                item.title === "Inventario"
                    ? "Mis propiedades"
                    : item.title === "Leads"
                            ? "Mis leads"
                            : item.title,
        }));

    return (
        <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-background text-foreground">
            <AdminSidebar userRole={profile.role} />
            <div className="flex min-w-0 max-w-full flex-col overflow-x-clip transition-[padding] duration-200 md:pl-[var(--admin-sidebar-width,256px)]">
                <header className="flex h-16 min-w-0 items-center gap-2 overflow-x-clip border-b border-border bg-background/95 px-3 backdrop-blur-xl sm:gap-4 sm:px-4 lg:px-6">
                    <Drawer direction="left">
                        <DrawerTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-11 w-11 shrink-0 rounded-full border-border-strong bg-surface text-foreground md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Abrir menú de navegación</span>
                            </Button>
                        </DrawerTrigger>
                        <DrawerContent className="h-full w-[min(18rem,85vw)] rounded-none border-r border-border bg-surface-subtle sm:max-w-xs">
                            <div className="flex h-16 items-center border-b border-border px-5">
                                <Logo href="/" size="sm" />
                            </div>
                            <div className="flex flex-col gap-1.5 p-4">
                                {mobileNavItems.map((item) => (
                                    <DrawerClose key={item.href} asChild>
                                        <Link
                                            href={item.href}
                                            className="rounded-xl border border-border bg-card px-3.5 py-3 text-sm font-medium text-ink-body transition-colors hover:border-border-hover hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                                        >
                                            {item.title}
                                        </Link>
                                    </DrawerClose>
                                ))}
                                <div className="mt-4 border-t border-border pt-4">
                                    <AdminLogoutButton compact />
                                </div>
                            </div>
                        </DrawerContent>
                    </Drawer>

                    <AdminBackButton />
                    <div className="min-w-0 flex-1" />
                    <AdminPublicLinksMenu />
                    <AdminTopbarActions />
                </header>

                <main className="flex min-w-0 max-w-full flex-1 flex-col gap-6 overflow-x-clip p-3 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

