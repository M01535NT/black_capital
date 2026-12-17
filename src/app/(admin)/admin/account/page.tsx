import { requireAdminSession } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { AdminPageHeader, adminCardClass } from "@/components/admin/admin-ui";
import { AgentStatusToggle } from "@/components/admin/agent-status-toggle";
import { AccountEmailForm } from "./email-form";
import { AccountPasswordForm } from "./password-form";
import { AccountProfileForm } from "./profile-form";
import { AccountPreferencesForm } from "./preferences-form";

export const revalidate = 0;

export default async function AccountPage() {
  const profile = await requireAdminSession();
  const supabase = createAdminClient();
  const { data: agent } = profile.agent_id
    ? await supabase
      .from("agents")
      .select("id, full_name, phone, photo_url, license_number, bio, is_active")
      .eq("id", profile.agent_id)
      .maybeSingle()
    : { data: null };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <AdminPageHeader
        eyebrow="Cuenta"
        title="Mi cuenta"
        description="Administra tu acceso personal al panel."
      />

      <section className={`${adminCardClass} p-5 sm:p-6`}>
        <div className="border-b border-border pb-5">
          <p className="text-xs font-medium text-primary">
            Perfil público
          </p>
          <h2 className="mt-1.5 text-xl font-medium text-foreground">Información profesional</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Estos datos alimentan tu perfil público y la información visible en asignaciones.
          </p>
        </div>
        <div className="mt-6">
          <div className="mb-6 rounded-xl border border-border bg-surface p-4">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-primary/10 text-xl font-semibold text-primary">
                {agent?.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element -- External profile URLs are user-managed and may not be whitelisted for next/image.
                  <img src={agent.photo_url} alt={agent.full_name || profile.full_name} className="h-full w-full object-cover" />
                ) : (
                  (agent?.full_name || profile.full_name).charAt(0).toUpperCase()
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-ink-tertiary">Vista previa</p>
                <h3 className="mt-1 truncate text-lg font-medium text-foreground">{agent?.full_name || profile.full_name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{agent?.phone || "Sin teléfono público"}</p>
                <p className="mt-3 line-clamp-3 text-sm text-ink-body">
                  {agent?.bio || "Agrega una bio para que el perfil público tenga contexto profesional."}
                </p>
              </div>
            </div>
          </div>
          <AccountProfileForm
            initialData={{
              full_name: agent?.full_name || profile.full_name,
              phone: agent?.phone || "",
              photo_url: agent?.photo_url || "",
              license_number: agent?.license_number || "",
              bio: agent?.bio || "",
            }}
          />
        </div>
      </section>

      <section className={`${adminCardClass} p-5 sm:p-6`}>
        <div className="border-b border-border pb-5">
          <p className="text-xs font-medium text-muted-foreground">
            Acceso
          </p>
          <h2 className="mt-1.5 text-xl font-medium text-foreground">Correo y contraseña</h2>
          <p className="mt-1 text-sm text-muted-foreground">Tu acceso actual es {profile.email}</p>
        </div>

        <AccountEmailForm currentEmail={profile.email} />
        <div className="mt-8 border-t border-border pt-2">
          <AccountPasswordForm />
        </div>
      </section>

      <section className={`${adminCardClass} p-5 sm:p-6`}>
        <div className="border-b border-border pb-5">
          <p className="text-xs font-medium text-muted-foreground">
            Preferencias
          </p>
          <h2 className="mt-1.5 text-xl font-medium text-foreground">Panel y notificaciones</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ajustes personales de experiencia. Se guardan en este dispositivo.
          </p>
        </div>
        <div className="mt-6">
          <AccountPreferencesForm profileId={profile.id} />
        </div>
      </section>

      {agent && (
        <section className={`${adminCardClass} p-5 sm:p-6`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Estado operativo
              </p>
              <h2 className="mt-1.5 text-xl font-medium text-foreground">
                {agent.is_active ? "Agente activo" : "Agente inactivo"}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Este estado controla si apareces como agente disponible para asignaciones y catálogo.
              </p>
            </div>
            <AgentStatusToggle agentId={agent.id} initialActive={!!agent.is_active} />
          </div>
        </section>
      )}
    </div>
  );
}

