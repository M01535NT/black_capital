import Image from "next/image";
import { MessageCircle, Mail } from "lucide-react";

export interface AgentInfo {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  photo_url: string | null;
  license_number: string | null;
}

/** Tarjeta de asesor asignado con foto, cédula y canales de contacto. */
export function AgentCard({ agent }: { agent: AgentInfo }) {
  return (
    <div className="flex items-start gap-4 sm:gap-5">
      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-strong bg-surface font-medium text-primary sm:size-24">
        {agent.photo_url ? (
          <Image
            src={agent.photo_url}
            alt={agent.full_name}
            width={96}
            height={96}
            className="size-full object-cover"
          />
        ) : (
          <span className="text-2xl">{agent.full_name.charAt(0).toUpperCase()}</span>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="text-display-3 text-foreground">{agent.full_name}</p>
        {agent.license_number && (
          <p className="text-xs font-medium text-ink-tertiary">Céd. {agent.license_number}</p>
        )}
        <div className="flex flex-wrap gap-2 pt-1.5">
          {agent.phone && (
            <a
              href={`https://wa.me/${agent.phone.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-on-primary"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          )}
          {agent.email && (
            <a
              href={`mailto:${agent.email}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-elevated"
            >
              <Mail className="size-3.5 text-primary" aria-hidden="true" />
              Email
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
