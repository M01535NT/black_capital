"use client";

import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { AgentRow } from "@/lib/validations/agent";
import { adminBadgeAccentClass, adminBadgeMutedClass } from "@/components/admin/admin-ui";

export const columns: ColumnDef<AgentRow>[] = [
    {
        accessorKey: "full_name",
        header: "Nombre",
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                    {row.getValue<string>("full_name").charAt(0)}
                </div>
                <span className="text-sm font-medium text-foreground">{row.getValue("full_name")}</span>
            </div>
        ),
    },
    {
        accessorKey: "email",
        header: "Correo",
        cell: ({ row }) => <span className="text-ink-body">{row.getValue("email") || "-"}</span>,
    },
    {
        accessorKey: "phone",
        header: "Teléfono",
        cell: ({ row }) => <span className="text-ink-body">{row.getValue("phone") || "-"}</span>,
    },
    {
        accessorKey: "license_number",
        header: "Cédula",
        cell: ({ row }) => <span className="text-ink-body">{row.getValue("license_number") || "-"}</span>,
    },
    {
        accessorKey: "is_active",
        header: "Estado",
        cell: ({ row }) => {
            const active = row.getValue("is_active") as boolean;
            return (
                <Badge
                    variant="outline"
                    className={active ? adminBadgeAccentClass : adminBadgeMutedClass}
                >
                    {active ? "Activo" : "Inactivo"}
                </Badge>
            );
        },
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const agent = row.original;
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 rounded-full p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel className="text-xs text-muted-foreground">Acciones</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                            <Link href={`/admin/agents/${agent.id}/edit`}>
                                <Pencil className="mr-2 h-3.5 w-3.5" />
                                Editar
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-3.5 w-3.5" />
                            Desactivar
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
