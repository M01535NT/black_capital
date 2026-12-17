"use client";

import { useState, useMemo } from "react";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterConfig {
    id: string;
    label: string;
    options: string[];
}

interface DataTableProps<TData> {
    columns: ColumnDef<TData>[];
    data: TData[];
    searchPlaceholder?: string;
    searchFields?: (keyof TData)[];
    filters?: FilterConfig[];
}

export function DataTable<TData extends object>({
    columns,
    data,
    searchPlaceholder = "Buscar...",
    searchFields,
    filters,
}: DataTableProps<TData>) {
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
    const [globalSearch, setGlobalSearch] = useState("");
    const [activeFilters, setActiveFilters] = useState<Record<string, string | null>>({});
    const [openFilter, setOpenFilter] = useState<string | null>(null);

    // Client-side filtering
    const filteredData = useMemo(() => {
        let result = data;

        // Global search
        if (globalSearch.trim()) {
            const q = globalSearch.toLowerCase();
            result = result.filter((row) => {
                // Search through specified fields, or all string fields
                const rowRecord = row as Record<string, unknown>;
                const fields: (keyof TData)[] = searchFields || (
                    Object.keys(rowRecord).filter((k) => typeof rowRecord[k] === "string") as (keyof TData)[]
                );
                return fields.some((key) => {
                    const val = row[key];
                    return typeof val === "string" && val.toLowerCase().includes(q);
                });
            });
        }

        // Column filters
        for (const [field, value] of Object.entries(activeFilters)) {
            if (value) {
                result = result.filter((row) => {
                    const cellVal = row[field as keyof TData];
                    return String(cellVal ?? "").toLowerCase() === value.toLowerCase();
                });
            }
        }

        return result;
    }, [data, globalSearch, activeFilters, searchFields]);

    // TanStack Table returns function-heavy instances that React Compiler intentionally skips.
    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onPaginationChange: setPagination,
        state: { pagination },
    });

    const hasActiveFilters = globalSearch.trim().length > 0 ||
        Object.values(activeFilters).some(v => v !== null);

    function clearFilters() {
        setGlobalSearch("");
        setActiveFilters({});
    }

    function exportCsv() {
        const rows = filteredData.map((row) => {
            const record = row as Record<string, unknown>;
            return Object.fromEntries(
                Object.entries(record).filter(([, value]) =>
                    ["string", "number", "boolean"].includes(typeof value)
                )
            );
        });
        const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
        const csv = [
            keys.join(","),
            ...rows.map((row) => keys.map((key) => JSON.stringify(row[key] ?? "")).join(",")),
        ].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `export-${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <div>
            {/* Search + Filters Bar */}
            <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                {/* Search */}
                <div className="relative min-w-[200px] max-w-sm flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder={searchPlaceholder}
                        value={globalSearch}
                        onChange={(e) => {
                            setGlobalSearch(e.target.value);
                            setPagination(prev => ({ ...prev, pageIndex: 0 }));
                        }}
                        className="h-10 pl-9 pr-8 text-sm"
                    />
                    {globalSearch && (
                        <button
                            type="button"
                            aria-label="Limpiar búsqueda"
                            onClick={() => setGlobalSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    )}
                </div>

                {/* Column Filters */}
                {filters?.map((filter) => {
                    const current = activeFilters[filter.id] || null;
                    const isOpen = openFilter === filter.id;

                    return <FilterDropdown
                        key={filter.id}
                        filter={filter}
                        current={current}
                        isOpen={isOpen}
                        onToggle={() => setOpenFilter(isOpen ? null : filter.id)}
                        onSelect={(value) => {
                            setActiveFilters(prev => ({ ...prev, [filter.id]: value }));
                            setOpenFilter(null);
                            setPagination(prev => ({ ...prev, pageIndex: 0 }));
                        }}
                    />;
                })}

                {/* Clear filters */}
                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="ml-auto text-xs font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        Limpiar filtros
                    </button>
                )}
                <button
                    type="button"
                    onClick={exportCsv}
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 text-xs font-medium text-ink-body transition-colors hover:border-border-hover hover:bg-surface-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                    <Download className="h-3.5 w-3.5" />
                    Exportar
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="border-border hover:bg-transparent">
                            {headerGroup.headers.map((header) => (
                                <TableHead key={header.id} className="text-xs font-medium text-muted-foreground">
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className="border-border hover:bg-surface/60"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-32 text-center">
                                    <div className="text-sm text-muted-foreground">
                                        {hasActiveFilters
                                            ? "Sin resultados para los filtros actuales."
                                            : "No hay datos disponibles."}
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Footer: Count + Pagination */}
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <span className="text-xs text-muted-foreground tabular-nums">
                    {filteredData.length} registro{filteredData.length !== 1 ? "s" : ""}
                    {filteredData.length !== data.length && (
                        <> de {data.length} totales</>
                    )}
                </span>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="h-8 px-3 text-xs"
                    >
                        Anterior
                    </Button>
                    <span className="px-1 text-xs text-muted-foreground tabular-nums">
                        {table.getState().pagination.pageIndex + 1} / {Math.max(table.getPageCount(), 1)}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="h-8 px-3 text-xs"
                    >
                        Siguiente
                    </Button>
                </div>
            </div>
        </div>
    );
}

function FilterDropdown({
    filter,
    current,
    isOpen,
    onToggle,
    onSelect,
}: {
    filter: FilterConfig;
    current: string | null;
    isOpen: boolean;
    onToggle: () => void;
    onSelect: (value: string | null) => void;
}) {
    return (
        <div className="relative">
            <button
                type="button"
                onClick={onToggle}
                className={cn(
                    "flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    current
                        ? "border-primary/35 bg-primary text-primary-foreground"
                        : "border-border-strong bg-surface text-ink-body hover:border-border-hover hover:bg-surface-elevated hover:text-foreground"
                )}
            >
                {filter.label}
                {current && <span className="ml-0.5">· {current}</span>}
                <ChevronDown className="ml-0.5 h-3 w-3" />
            </button>
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-10" onClick={onToggle} />
                    <div className="absolute left-0 top-full z-20 mt-1.5 min-w-[170px] overflow-hidden rounded-xl border border-border-strong bg-card p-1 shadow-2xl shadow-black/50">
                        <button
                            type="button"
                            onClick={() => onSelect(null)}
                            className={cn(
                                "w-full rounded-lg px-3 py-2 text-left text-xs transition-colors",
                                !current ? "font-medium text-primary" : "text-muted-foreground hover:bg-surface hover:text-foreground"
                            )}
                        >
                            Tod{filter.label.toLowerCase().endsWith("s") ? "os" : "as"}
                        </button>
                        <div className="my-1 border-t border-border" />
                        {filter.options.map((opt) => (
                            <button
                                type="button"
                                key={opt}
                                onClick={() => onSelect(opt)}
                                className={cn(
                                    "w-full rounded-lg px-3 py-2 text-left text-xs transition-colors",
                                    current === opt
                                        ? "bg-surface font-medium text-primary"
                                        : "text-ink-body hover:bg-surface hover:text-foreground"
                                )}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
