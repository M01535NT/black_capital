import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="min-h-[60dvh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
                <p className="text-muted-foreground text-sm">Cargando...</p>
            </div>
        </div>
    );
}
