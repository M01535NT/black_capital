"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, Image as ImageIcon, Type, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { DEFAULT_SITE_SETTINGS as DEFAULTS, normalizeSiteSettings, type SiteSettings as AppSettings } from "@/lib/site-settings-schema";

const STORAGE_KEY = "black-capital-settings";
const LEGACY_STORAGE_KEY = "black-corporativo-settings";

function loadFromStorage(): AppSettings {
    if (typeof window === "undefined") return DEFAULTS;
    try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
        if (raw) {
            const settings = normalizeSiteSettings(JSON.parse(raw));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
            return settings;
        }
    } catch {}
    return DEFAULTS;
}

function saveToStorage(settings: AppSettings) {
    if (typeof window === "undefined") return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* Remote persistence remains authoritative. */ }
}

export function SettingsForm() {
    const [settings, setSettings] = useState<AppSettings>(DEFAULTS);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [saveError, setSaveError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch("/api/settings");
                if (res.ok) {
                    const data = await res.json();
                    setSettings({ ...DEFAULTS, ...data });
                    saveToStorage({ ...DEFAULTS, ...data });
                } else {
                    setSettings(loadFromStorage());
                }
            } catch {
                setSettings(loadFromStorage());
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    const update = (key: keyof AppSettings, value: string) => {
        setSettings(prev => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = async () => {
        setSaving(true);
        setSaveError("");
        setSaved(false);
        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings),
            });
            if (!res.ok) throw new Error("No se pudo guardar la configuración. Tus cambios se conservan en el formulario.");
            const data = await res.json();
            const persisted = normalizeSiteSettings(data);
            setSettings(persisted);
            saveToStorage(persisted);
            setSaved(true);
        } catch {
            setSaveError("No se pudo guardar la configuración. Revisa los datos e intenta de nuevo.");
        } finally {
            setSaving(false);
            setTimeout(() => setSaved(false), 3000);
        }
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {saveError && <p role="alert" data-testid="settings-save-error" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">{saveError}</p>}
            <AdminPageHeader
                eyebrow="Sistema"
                title="Configuración"
                description="Personaliza contenido, contacto y mensajes operativos del sitio."
            />

            {/* Hero */}
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <ImageIcon className="h-5 w-5 text-primary" />
                    <CardTitle>Hero Homepage</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink-body">URL de video (Hero)</label>
                        <Input
                            placeholder="https://.../portada.webm"
                            value={settings.heroVideoUrl}
                            onChange={e => update("heroVideoUrl", e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink-body">URL de imagen (Hero fallback)</label>
                        <Input
                            placeholder="https://..."
                            value={settings.heroImageUrl}
                            onChange={e => update("heroImageUrl", e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Brand Pages */}
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <Type className="h-5 w-5 text-primary" />
                    <CardTitle>Títulos de marcas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {([
                        { keyTitle: "luxuryHeroTitle", keySubtitle: "luxuryHeroSubtitle", label: "Black Luxury" },
                        { keyTitle: "businessHeroTitle", keySubtitle: "businessHeroSubtitle", label: "Black Business" },
                        { keyTitle: "industrialHeroTitle", keySubtitle: "industrialHeroSubtitle", label: "Black Industrial" },
                    ] satisfies Array<{ keyTitle: keyof AppSettings; keySubtitle: keyof AppSettings; label: string }>).map((brand) => (
                        <div key={brand.label} className="space-y-3 rounded-xl border border-border bg-surface-subtle p-4">
                            <p className="text-xs font-medium text-primary">{brand.label}</p>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-ink-body">Título</label>
                                    <Input
                                        value={String(settings[brand.keyTitle] ?? "")}
                                        onChange={e => update(brand.keyTitle, e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-ink-body">Subtítulo</label>
                                    <Input
                                        value={String(settings[brand.keySubtitle] ?? "")}
                                        onChange={e => update(brand.keySubtitle, e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Contact */}
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <CardTitle>Información de contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink-body">
                                <Phone className="h-3.5 w-3.5 text-primary" /> Teléfono
                            </label>
                            <Input
                                value={settings.contactPhone}
                                onChange={e => update("contactPhone", e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink-body">
                                <Mail className="h-3.5 w-3.5 text-primary" /> Correo
                            </label>
                            <Input
                                value={settings.contactEmail}
                                onChange={e => update("contactEmail", e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink-body">
                            <MapPin className="h-3.5 w-3.5 text-primary" /> Dirección
                        </label>
                        <Textarea
                            value={settings.contactAddress}
                            onChange={e => update("contactAddress", e.target.value)}
                            className="h-20"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* WhatsApp */}
            <Card>
                <CardHeader className="flex flex-row items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    <CardTitle>Plantilla WhatsApp</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink-body">Mensaje predeterminado</label>
                        <Textarea
                            value={settings.whatsAppTemplate}
                            onChange={e => update("whatsAppTemplate", e.target.value)}
                            className="h-24"
                            placeholder="Hola, estoy interesado en..."
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="flex items-center gap-4">
                <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="px-6"
                >
                    {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Guardar configuración
                </Button>
                {saved && (
                    <span className="text-xs font-medium text-primary">Configuración guardada correctamente.</span>
                )}
            </div>
        </div>
    );
}
