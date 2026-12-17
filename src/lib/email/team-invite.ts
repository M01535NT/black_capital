import type { AdminRole } from "@/lib/auth";
import { sendOperationalEmail } from "@/lib/email";

interface TeamInviteEmailInput {
  to: string;
  fullName: string;
  role: AdminRole;
  actionLink: string;
}

export async function sendTeamInviteEmail(input: TeamInviteEmailInput) {
  return sendOperationalEmail({
    to: input.to,
    subject: `Bienvenido a Black Capital, ${input.fullName}`,
    html: renderTeamInviteEmail(input),
  });
}

function renderTeamInviteEmail(input: TeamInviteEmailInput) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const panelUrl = `${siteUrl}/admin`;
  const isAdmin = input.role === "admin";
  const roleLabel = isAdmin ? "Administrador" : "Agente";
  const headline = isAdmin
    ? "Tu acceso completo al panel ya está listo."
    : "Tu acceso al panel de agente ya está listo.";
  const description = isAdmin
    ? "Podrás gestionar inventario, leads, equipo, configuración y operación interna desde un solo panel."
    : "Podrás gestionar tu actividad comercial, leads asignados e inventario relacionado desde el panel interno.";
  const capabilityItems = isAdmin
    ? ["Publicar y editar propiedades", "Administrar leads y asignaciones", "Gestionar equipo y configuración"]
    : ["Consultar tus leads asignados", "Gestionar propiedades relacionadas", "Actualizar tu información profesional"];

  return `
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bienvenido a Black Capital</title>
  </head>
  <body style="margin:0;background:#090909;padding:0;font-family:'IBM Plex Sans',system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#F5F5F5;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      Configura tu contraseña y entra al panel interno de Black Capital.
    </div>

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#090909;">
      <tr>
        <td align="center" style="padding:36px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;border:1px solid #212121;border-radius:16px;background:#141414;">
            <tr>
              <td style="padding:32px 32px 24px;border-bottom:1px solid #212121;">
                <div style="font-size:1.5rem;font-weight:700;line-height:1;letter-spacing:0.03em;text-transform:uppercase;color:#F5F5F5;">
                  BLACK <span style="color:#F0B90B;">CAPITAL</span>
                </div>
                <div style="margin-top:8px;color:#9E9E9E;font-size:0.8125rem;font-weight:500;">
                  Panel interno · ${roleLabel}
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:32px 32px 12px;">
                <h1 style="margin:0;color:#F5F5F5;font-size:1.5rem;line-height:1.2;letter-spacing:-0.02em;font-weight:500;">
                  ${headline}
                </h1>
                <p style="margin:16px 0 0;color:#D4D4D4;font-size:1rem;line-height:1.65;font-weight:400;">
                  Hola, ${input.fullName}. Tu perfil fue dado de alta en Black Capital. Antes de entrar, configura tu contraseña desde el botón principal.
                </p>
                <p style="margin:12px 0 0;color:#9E9E9E;font-size:0.9375rem;line-height:1.65;font-weight:400;">
                  ${description}
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:20px 32px 4px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #212121;border-radius:12px;background:#111111;">
                  ${capabilityItems
                    .map(
                      (item) => `
                    <tr>
                      <td style="width:28px;padding:12px 0 12px 16px;color:#F0B90B;font-size:0.875rem;font-weight:600;">
                        -
                      </td>
                      <td style="padding:12px 16px 12px 0;color:#D4D4D4;font-size:0.9375rem;line-height:1.45;font-weight:400;">
                        ${item}
                      </td>
                    </tr>
                  `,
                    )
                    .join("")}
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 32px 10px;">
                <a href="${input.actionLink}" style="display:inline-block;background:#F0B90B;color:#090909;text-decoration:none;padding:14px 24px;border-radius:9999px;font-size:0.9375rem;font-weight:500;line-height:1;">
                  Configurar contraseña
                </a>
              </td>
            </tr>

            <tr>
              <td style="padding:16px 32px 32px;">
                <p style="margin:0;color:#9E9E9E;font-size:0.8125rem;line-height:1.5;">
                  Después de configurar tu contraseña, entra al panel desde:
                  <br />
                  <a href="${panelUrl}" style="color:#F0B90B;text-decoration:none;">${panelUrl}</a>
                </p>
                <p style="margin:16px 0 0;color:#8A8A8A;font-size:0.75rem;line-height:1.5;">
                  Si no esperabas este correo, puedes ignorarlo. Este enlace fue generado para configurar tu acceso interno.
                </p>
              </td>
            </tr>
          </table>

          <p style="max-width:640px;margin:16px auto 0;color:#8A8A8A;font-size:0.75rem;line-height:1.5;text-align:center;">
            Black Capital · Tijuana, Baja California
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}
