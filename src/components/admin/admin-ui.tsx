import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const adminCardClass =
    "min-w-0 max-w-full rounded-2xl border border-border bg-card";

export const adminBadgeClass =
    "rounded-full border border-border-strong bg-surface text-ink-body";

export const adminBadgeAccentClass =
    "rounded-full border border-primary/25 bg-primary/10 text-primary";

export const adminBadgeMutedClass =
    "rounded-full border border-border bg-surface text-muted-foreground";

export const adminNoticeClass =
    "rounded-xl border border-primary/25 bg-primary/10 px-3.5 py-2.5 text-sm text-primary";

export function AdminPageHeader({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    action?: { label: string; href: string; icon?: LucideIcon };
}) {
    const Icon = action?.icon;

    return (
        <div className="flex min-w-0 flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
                {eyebrow && (
                    <p className="mb-2 text-xs font-medium text-primary">
                        {eyebrow}
                    </p>
                )}
                <h1 className="break-words text-3xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {action && (
                <Link
                    href={action.href}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                    {action.label}
                </Link>
            )}
        </div>
    );
}

export function AdminStatCard({
    href,
    icon: Icon,
    label,
    value,
    note,
    accent = "gold",
}: {
    href?: string;
    icon: LucideIcon;
    label: string;
    value: string | number;
    note?: string;
    accent?: "gold" | "muted";
}) {
    const content = (
        <div className={cn(adminCardClass, "group p-5 transition-colors hover:border-border-hover")}>
            <div className="mb-5 flex items-center justify-between">
                <span
                    className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl border",
                        accent === "gold" && "border-primary/25 bg-primary text-primary-foreground",
                        accent === "muted" && "border-border-strong bg-surface text-muted-foreground",
                    )}
                >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {href && (
                    <ArrowRight className="h-4 w-4 text-ink-tertiary transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                )}
            </div>
            <p className="text-3xl font-semibold leading-none tabular-nums text-foreground sm:text-4xl">{value}</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">{label}</p>
            {note && <p className="mt-1.5 text-xs leading-5 text-ink-tertiary">{note}</p>}
        </div>
    );

    return href ? (
        <Link href={href} className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
            {content}
        </Link>
    ) : content;
}

export function AdminSectionCard({
    title,
    action,
    children,
    className,
}: {
    title: string;
    action?: { label: string; href: string };
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section className={cn(adminCardClass, "p-5", className)}>
            <div className="mb-5 flex min-w-0 items-center justify-between gap-4">
                <h2 className="min-w-0 text-sm font-medium text-foreground">{title}</h2>
                {action && (
                    <Link
                        href={action.href}
                        className="text-xs font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        {action.label}
                    </Link>
                )}
            </div>
            {children}
        </section>
    );
}

export function AdminEmptyState({
    icon: Icon,
    title,
    description,
    action,
}: {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: { label: string; href: string };
}) {
    return (
        <div className={cn(adminCardClass, "px-6 py-14 text-center")}>
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary text-primary-foreground">
                <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-medium text-foreground">{title}</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
            {action && (
                <Link
                    href={action.href}
                    className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                    {action.label}
                </Link>
            )}
        </div>
    );
}

