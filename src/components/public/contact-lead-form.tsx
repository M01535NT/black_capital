"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { leadSchema } from "@/lib/validations/lead";
import { useReadOnlyPreview } from "./site-settings-provider";

const interestOptions = [
  "Comprar",
  "Rentar",
  "Vender",
  "Saber cuánto puede valer",
  "Solicitar una visita",
  "Asesoría",
];

const services: Record<string, string> = {
  "opinion-de-valor": "Saber cuánto puede valer",
  "dictamen-factibilidad": "Asesoría",
  "plan-comercializacion": "Vender",
  "fotografia-video": "Vender",
};

const goals: Record<string, string> = {
  vender: "Vender",
  comprar: "Comprar",
  rentar: "Rentar",
  renta: "Rentar",
  "poner-en-renta": "Rentar",
  "consultar-propiedad": "Solicitar una visita",
  "solicitar-visita": "Solicitar una visita",
  asesoria: "Asesoría",
  invertir: "Asesoría",
};

const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground transition-[border-color,box-shadow] duration-150 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none sm:h-12 sm:text-base";
const inputClass = "h-11 rounded-xl border-border bg-background sm:h-12";
const labelClass = "block space-y-2 text-sm font-medium text-muted-foreground";

export function ContactLeadForm({
  ownerGoal,
  onOwnerGoalChange,
}: {
  ownerGoal?: string;
  onOwnerGoalChange?: (goal: string) => void;
}) {
  const readOnly = useReadOnlyPreview();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [propertyRemoved, setPropertyRemoved] = useState(false);
  const isOwner = ownerGoal !== undefined;
  const service = searchParams.get("servicio") || searchParams.get("service") || "";
  const objective = searchParams.get("objetivo") || "";
  const brand = searchParams.get("brand") || "";
  const property = searchParams.get("property") || "";
  const title =
    searchParams.get("title") ||
    searchParams.get("propiedad") ||
    property ||
    searchParams.get("property_id") ||
    "";
  const candidateId = searchParams.get("property_id") || property;
  const propertyId =
    candidateId && leadSchema.shape.property_id.safeParse(candidateId).success
      ? candidateId
      : undefined;
  const hasProperty = !propertyRemoved && !!(title || propertyId);
  const defaultInterest = services[service] || goals[objective] || "Comprar";
  const context = [
    brand ? `Segmento: ${brand}` : "",
    service ? `Servicio: ${service}` : "",
    objective ? `Objetivo de origen: ${objective}` : "",
    ...["contexto", "interes", "calculadora", "busqueda"].map((key) =>
      searchParams.get(key) ? `${key}: ${searchParams.get(key)}` : "",
    ),
  ].filter(Boolean);
  const calculatorLabels: Record<string, string> = {
    roi: "Rendimiento de renta",
    hipoteca: "Hipoteca",
    flipping: "Compra y remodelación",
    isai: "Impuestos",
  };
  const contextLabels = [
    ({ luxury: "Residencial", business: "Comercial", industrial: "Industrial" } as Record<
      string,
      string
    >)[brand],
    services[service],
    goals[objective],
    calculatorLabels[searchParams.get("calculadora") || ""],
  ].filter(Boolean);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (readOnly) return;
    const formData = new FormData(event.currentTarget);
    const notes = [
      isOwner ? "Solicitud de propietario" : "Contacto web",
      `Interés: ${formData.get("interest") || "No especificado"}`,
      ...context,
      hasProperty ? `Inmueble: ${title}${property && property !== title ? ` (${property})` : ""}` : "",
      isOwner ? `Tipo: ${formData.get("property_type")}. Zona: ${formData.get("zone")}` : "",
      formData.get("message") || "",
    ]
      .filter(Boolean)
      .join(". ");
    const source =
      brand === "luxury"
        ? "landing_luxury"
        : brand === "business"
          ? "landing_business"
          : brand === "industrial"
            ? "landing_industrial"
            : "organic";
    const payload = {
      company_honeypot: formData.get("company_honeypot"),
      full_name: String(formData.get("full_name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: formData.get("phone") || "",
      privacy_accepted: formData.get("privacy_accepted") === "on",
      source,
      status: "new",
      notes,
      ...(hasProperty && propertyId ? { property_id: propertyId } : {}),
    };
    const validation = leadSchema.safeParse(payload);
    if (!validation.success) {
      setErrorMessage(validation.error.issues.map((issue) => issue.message).join(". "));
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("/api/public-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setErrorMessage(
          response.status === 429
            ? "Hay demasiadas solicitudes. Espera un minuto y vuelve a intentar."
            : "No se pudo enviar. Intenta de nuevo o contáctanos por WhatsApp.",
        );
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMessage("No se pudo conectar. Revisa tu conexión e intenta de nuevo.");
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div
        className="rounded-2xl border border-primary/30 bg-background p-6 sm:p-8"
        role="status"
      >
        <CheckCircle2 className="mb-5 h-9 w-9 text-primary" aria-hidden="true" />
        <h3 className="mb-3 text-display-3 text-foreground">Solicitud registrada</h3>
        <p className="text-body-sm leading-relaxed text-muted-foreground">
          {isOwner
            ? "Revisaremos el tipo de inmueble, la zona y tu objetivo. Te contactaremos por correo o al teléfono que compartiste para acordar una primera conversación y definir el siguiente paso."
            : "Te contactaremos por correo o al teléfono que compartiste para revisar tu consulta y acordar el siguiente paso."}
        </p>
      </div>
    );

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5"
      aria-label={isOwner ? "Solicitud para propietarios" : "Solicitud de contacto"}
    >
      <input
        type="text"
        name="company_honeypot"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {hasProperty && (
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-primary/30 bg-background p-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-primary">Tu consulta sobre</p>
            <p className="mt-1 break-words text-sm font-medium text-foreground">{title}</p>
          </div>
          <button
            type="button"
            onClick={() => setPropertyRemoved(true)}
            aria-label="Quitar inmueble"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          {propertyId && <input type="hidden" name="property_id" value={propertyId} />}
        </div>
      )}
      {contextLabels.length > 0 && (
        <p className="break-words text-xs font-medium text-ink-tertiary">{contextLabels.join(" · ")}</p>
      )}
      {isOwner && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            <span>Tipo de inmueble</span>
            <select name="property_type" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Selecciona un tipo
              </option>
              {[
                "Casa",
                "Departamento",
                "Terreno",
                "Local comercial",
                "Oficina",
                "Bodega o nave",
                "Otro",
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            <span>Zona o colonia</span>
            <Input
              name="zone"
              required
              maxLength={160}
              className={inputClass}
              placeholder="Ej. Zona Río, Tijuana"
            />
          </label>
        </div>
      )}
      <label className={labelClass}>
        <span>{isOwner ? "Objetivo" : "Interés principal"}</span>
        {isOwner ? (
          <select
            name="interest"
            value={ownerGoal}
            onChange={(event) => onOwnerGoalChange?.(event.target.value)}
            className={fieldClass}
          >
            <option>Vender</option>
            <option>Poner en renta</option>
          </select>
        ) : (
          <select name="interest" defaultValue={defaultInterest} className={fieldClass}>
            {interestOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          <span>Nombre completo</span>
          <Input
            name="full_name"
            required
            minLength={2}
            maxLength={160}
            autoComplete="name"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span>Correo electrónico</span>
          <Input name="email" required type="email" autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className={labelClass}>
        <span>
          WhatsApp o teléfono <span className="font-normal text-ink-tertiary">(opcional)</span>
        </span>
        <Input
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-label="WhatsApp o teléfono"
          className={inputClass}
        />
      </label>
      {!isOwner && (
        <label className={labelClass}>
          <span>
            Cuéntanos qué necesitas <span className="font-normal text-ink-tertiary">(opcional)</span>
          </span>
          <textarea
            name="message"
            rows={3}
            maxLength={4000}
            placeholder="Zona, tipo de propiedad y qué quieres hacer."
            className="w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground transition-[border-color,box-shadow] duration-150 placeholder:text-ink-tertiary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none sm:text-base"
          />
        </label>
      )}
      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-xs leading-relaxed text-muted-foreground">
        <input
          name="privacy_accepted"
          type="checkbox"
          required
          className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
        />
        <span>
          Acepto el{" "}
          <Link
            href="/legal/aviso-privacidad"
            className="inline-block py-1 font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
          >
            aviso de privacidad
          </Link>{" "}
          y autorizo que me contacten sobre este mensaje.
        </span>
      </label>
      {readOnly && (
        <p role="status" className="text-body-sm text-muted-foreground">
          Los envíos están desactivados en esta vista previa.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-body-sm text-error">
          {errorMessage} Tus datos se conservan.
        </p>
      )}
      <Button
        type="submit"
        disabled={readOnly || status === "submitting"}
        className="min-h-12 w-full rounded-full bg-primary px-7 text-[15px] font-medium text-on-primary hover:bg-primary-hover active:scale-[0.97] sm:w-auto"
      >
        {status === "submitting" ? (
          <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
        ) : null}
        {status === "submitting"
          ? "Enviando"
          : isOwner
            ? "Solicitar orientación"
            : "Enviar mensaje"}
        {status !== "submitting" && <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />}
      </Button>
    </form>
  );
}
