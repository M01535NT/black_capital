import { Loader2 } from "lucide-react";

export default function PropertyEditLoading() {
    return (
        <div className="min-h-[60dvh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Cargando formulario de edición...</p>
            </div>
        </div>
    );
}
