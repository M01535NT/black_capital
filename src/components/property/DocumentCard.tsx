"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, FileText, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export interface DocumentLink {
  id: string;
  label: string;
  type: string;
}

type Step = "idle" | "checking" | "form" | "code" | "ready" | "error";

type DocumentCardProps = {
  doc: DocumentLink;
  propertyId: string;
  propertyTitle: string;
};

export function DocumentCard({ doc, propertyId, propertyTitle }: DocumentCardProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("idle");
  const [error, setError] = useState("");
  const [requestId, setRequestId] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [devCode, setDevCode] = useState("");

  async function startRequestFromSession() {
    setOpen(true);
    setStep("checking");
    setError("");
    setDevCode("");

    try {
      const response = await fetch("/api/document-access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertyId, documentId: doc.id }),
      });
      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error || "No se pudo iniciar la solicitud.");
      }

      if (json.downloadUrl) {
        setRequestId(json.requestId || "");
        setDownloadUrl(json.downloadUrl);
        setStep("ready");
        return;
      }

      setStep("form");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar la solicitud.");
      setStep("error");
    }
  }

  async function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("checking");
    setError("");

    const formData = new FormData(event.currentTarget);
    const body = {
      propertyId,
      documentId: doc.id,
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      acceptedNda: formData.get("acceptedNda") === "on",
      acceptedPrivacy: formData.get("acceptedPrivacy") === "on",
    };

    try {
      const response = await fetch("/api/document-access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error || "No se pudo enviar la solicitud.");
      }

      if (json.downloadUrl) {
        setRequestId(json.requestId || "");
        setDownloadUrl(json.downloadUrl);
        setStep("ready");
        return;
      }

      setRequestId(json.requestId || "");
      setDevCode(json.devCode || "");
      setStep("code");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar la solicitud.");
      setStep("form");
    }
  }

  async function submitCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("checking");
    setError("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/document-access/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          code: String(formData.get("code") || ""),
        }),
      });
      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.error || "No se pudo validar el código.");
      }

      setDownloadUrl(json.downloadUrl);
      setStep("ready");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo validar el código.");
      setStep("code");
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setStep("idle");
      setError("");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={startRequestFromSession}
        aria-label={`Solicitar documento: ${doc.label}`}
        className="group flex min-h-14 w-full items-center gap-3 rounded-xl border border-border bg-surface-subtle p-3.5 text-left transition-[border-color,background-color] duration-150 hover:border-border-strong hover:bg-surface"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
          <FileText className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
            {doc.label}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-tertiary">
            <LockKeyhole className="size-3" aria-hidden="true" />
            {doc.type}
          </span>
        </span>
        <span className="shrink-0 rounded-full border border-border-strong px-3 py-1 text-xs font-medium text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
          Solicitar
        </span>
      </button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="border-border bg-surface-subtle text-foreground sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-display-3 leading-tight text-foreground">
              Solicitar documento
            </DialogTitle>
            <DialogDescription className="text-body-sm text-muted-foreground">
              {doc.label} · {propertyTitle}
            </DialogDescription>
          </DialogHeader>

          {step === "checking" && (
            <div className="flex min-h-40 items-center justify-center gap-3 text-body-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
              Preparando...
            </div>
          )}

          {step === "error" && (
            <div className="space-y-4">
              <p role="alert" className="rounded-xl border border-error/30 bg-error/10 p-3.5 text-body-sm text-foreground">
                {error}
              </p>
              <Button type="button" onClick={() => setStep("form")} className="min-h-11 rounded-full px-6">
                Intentar de nuevo
              </Button>
            </div>
          )}

          {step === "form" && (
            <form onSubmit={submitProfile} className="space-y-4">
              {error && (
                <p role="alert" className="rounded-xl border border-error/30 bg-error/10 p-3.5 text-body-sm text-foreground">
                  {error}
                </p>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-muted-foreground">
                  Nombre completo
                  <Input name="fullName" required minLength={2} autoComplete="name" className="bg-background" />
                </label>
                <label className="space-y-2 text-sm font-medium text-muted-foreground">
                  WhatsApp
                  <Input
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+52 664 000 0000"
                    className="bg-background"
                  />
                </label>
              </div>
              <label className="block space-y-2 text-sm font-medium text-muted-foreground">
                Correo opcional
                <Input name="email" type="email" autoComplete="email" className="bg-background" />
              </label>
              <div className="space-y-3 rounded-xl border border-border bg-card p-3.5">
                <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-body">
                  <input name="acceptedNda" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                  Acepto el NDA para consultar documentos privados de esta propiedad.
                </label>
                <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-body">
                  <input name="acceptedPrivacy" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                  Acepto el aviso de privacidad y el uso de mis datos para seguimiento inmobiliario.
                </label>
              </div>
              <Button type="submit" className="min-h-11 w-full rounded-full px-6">
                Solicitar documento
              </Button>
            </form>
          )}

          {step === "code" && (
            <form onSubmit={submitCode} className="space-y-4">
              {error && (
                <p role="alert" className="rounded-xl border border-error/30 bg-error/10 p-3.5 text-body-sm text-foreground">
                  {error}
                </p>
              )}
              <div className="rounded-xl border border-primary/25 bg-primary/10 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-body-sm leading-relaxed text-ink-body">
                    Enviamos un código a tu WhatsApp. Al validarlo, quedará registrada tu solicitud y podrás abrir el documento.
                  </p>
                </div>
              </div>
              {devCode && (
                <p className="rounded-xl border border-border bg-card p-3 text-body-sm text-muted-foreground">
                  Código de prueba local:{" "}
                  <span className="font-mono font-semibold text-primary">{devCode}</span>
                </p>
              )}
              <label className="block space-y-2 text-sm font-medium text-muted-foreground">
                Código de verificación
                <Input
                  name="code"
                  required
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  className="bg-background"
                />
              </label>
              <Button type="submit" className="min-h-11 w-full rounded-full px-6">
                Validar WhatsApp
              </Button>
            </form>
          )}

          {step === "ready" && (
            <div className="space-y-5">
              <div className="rounded-xl border border-primary/25 bg-primary/10 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Solicitud registrada.</p>
                    <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">
                      Tu acceso queda validado para futuras solicitudes mientras la sesión siga vigente.
                    </p>
                  </div>
                </div>
              </div>
              <Button asChild className="min-h-11 w-full rounded-full px-6">
                <a href={downloadUrl} target="_blank" rel="noopener noreferrer">
                  Abrir documento
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
