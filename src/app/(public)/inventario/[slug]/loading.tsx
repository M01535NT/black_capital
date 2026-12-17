export default function PropertyLoading() {
    return (
        <div className="min-h-dvh w-full bg-background" aria-busy="true" aria-label="Cargando propiedad">
            {/* Encabezado compacto */}
            <div className="border-b border-border pt-24 lg:pt-28">
                <div className="mx-auto max-w-[90rem] space-y-4 px-6 pb-7 sm:px-10 lg:px-16">
                    <div className="skeleton-shimmer h-3 w-28 rounded-full" />
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <div className="skeleton-shimmer h-5 w-44 rounded-lg" />
                            <div className="skeleton-shimmer h-10 w-72 rounded-xl sm:w-96" />
                        </div>
                        <div className="skeleton-shimmer h-8 w-40 rounded-lg" />
                    </div>
                </div>
            </div>

            {/* Galería */}
            <div className="border-b border-border">
                <div className="mx-auto max-w-[90rem] space-y-3 px-4 py-8 sm:px-10 lg:px-16">
                    <div className="skeleton-shimmer h-4 w-24 rounded-full" />
                    <div className="skeleton-shimmer aspect-[16/9] rounded-2xl sm:aspect-[16/10]" />
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="skeleton-shimmer size-12 shrink-0 rounded-lg" />
                        ))}
                    </div>
                </div>
            </div>

            {/* Shell: índice + contenido */}
            <div className="mx-auto grid max-w-[90rem] grid-cols-1 px-4 sm:px-10 lg:grid-cols-[220px_1fr] lg:px-16">
                <div className="hidden space-y-4 border-r border-border py-10 pr-8 lg:block">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="skeleton-shimmer h-3.5 w-32 rounded-full" />
                    ))}
                </div>
                <div className="space-y-10 py-8 md:py-10 lg:pl-12">
                    <div className="space-y-3">
                        {[90, 85, 70, 80].map((w, i) => (
                            <div key={i} className="skeleton-shimmer h-3.5 rounded-full" style={{ width: `${w}%` }} />
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2 bg-background p-4">
                                <div className="skeleton-shimmer h-5 w-16 rounded-md" />
                                <div className="skeleton-shimmer h-3 w-20 rounded-full" />
                            </div>
                        ))}
                    </div>
                    <div className="space-y-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="skeleton-shimmer h-4 w-full rounded-full" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
