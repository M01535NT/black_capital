# Black Capital

Página web inmobiliaria enfocada en el mercado de Tijuana y Baja California (Tijuana, Rosarito, Ensenada y Tecate), orientada a propietarios, compradores, arrendatarios e inversionistas en tres líneas de uso:

- **Residencial** — Casas, departamentos y terrenos en fraccionamientos privados (`/inventario?uso=Residencial`)
- **Comercial** — Oficinas, locales y plazas (`/inventario?uso=Comercial`)
- **Industrial** — Naves logísticas, bodegas y parques industriales (`/inventario?uso=Industrial`)

Incluye catálogo público unificado con filtros por uso/operación/zona/moneda, página dedicada para propietarios (`/propietarios`), herramientas financieras (`/herramientas`), captación de leads (formularios + WhatsApp), descarga de documentos protegidos con verificación por WhatsApp, y un backoffice (`/admin`) con CRM de leads, gestión de inventario y equipo.

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16 (App Router) · React 19 · TypeScript |
| Estilos y tipografía | Tailwind CSS v4 + shadcn/ui · IBM Plex Sans autoalojada (`@fontsource/ibm-plex-sans`) |
| Base de datos | Supabase (PostgreSQL 17 + RLS + Storage) |
| Autenticación | Supabase Auth (usuarios con roles `admin` / `agent`) |
| Animaciones y UI | Framer Motion + GSAP 3.15 (`ScrollTrigger`) + bloques propios y primitivos Magic UI |
| Formularios y tablas | React Hook Form + Zod v4 · TanStack Table |
| Emails | Resend API |
| Analytics | PostHog + Vercel Analytics + Speed Insights |
| Tests | Playwright (suite pública + suite aislada contra stack Docker local) |
| PWA | `@ducanh2912/next-pwa` |

## Requisitos

- Node.js 20+ (Vercel despliega con Node 24.x)
- npm
- Un proyecto de Supabase (URL + keys) para ejecución remota, o Docker para el stack local aislado

## Estructura

```
src/
  app/
    (public)/                 # Rutas públicas vigentes
      page.tsx                # Portada (Hero, Destacadas, Categorías, #nosotros, FAQ, CTA)
      inventario/             # Catálogo unificado (filtros por uso, tipo, zona, moneda)
        [slug]/               # Detalle de propiedad + ficha técnica + documentos protegidos
      propietarios/           # Captación y proceso para propietarios (venta/renta)
      herramientas/           # Calculadoras financieras (hipoteca, ROI, flipping, ISAI)
      contacto/               # Contacto directo y sección #equipo
      legal/                  # Aviso de privacidad + Términos y condiciones
    (admin)/                  # Backoffice (/admin), protegido server-side por rol
      admin/
        properties/           # Inventario (+ new, [id]/edit)
        leads/                # CRM de leads (+ [id])
        agents/               # Equipo (+ new, [id], [id]/edit)
        users/                # Gestión de usuarios
        settings/             # Configuración del sitio (app_settings)
        account/              # Mi cuenta
    admin/
      login/                  # Login admin
      setup/                  # Alta del primer administrador
      reset-password/         # Recuperación de contraseña
      update-password/        # Cambio de contraseña
    api/                      # API routes (ver abajo)
  components/
    home/                     # Secciones de portada (HomeHero, FeaturedInventory, ToolsSection, MethodologyStack, FaqSection, ClosingCTA)
    blocks/                   # Bloques estructurales reutilizables (SectionShell, PageHeader, StatsGrid, FeatureGrid, FaqSplit, CtaBanner)
    magicui/                  # Primitivos animados (Marquee, TextAnimate, NumberTicker, BlurFade, BorderBeam, ShimmerButton, MagicCard, AnimatedShinyText)
    motion/                   # Transiciones de ruta (RouteTransition)
    visual/                   # Primitivos GSAP / visuales (CinematicImage)
    layout/                   # Header, NavOverlay, Footer, Logo, ScrollProgress
    property/                 # Tarjetas, ficha técnica, ubicación, documentos, guardados
    public/                   # Catálogo, formularios de contacto, flujo de propietarios, proveedores
    tools/                    # Calculadoras inmobiliarias y selector
    seo/                      # JsonLd estructurado
    admin/                    # Sidebar, DataTable, formularios CRM
    ui/                       # Primitivos shadcn/ui
  lib/
    auth.ts                   # requireAdminSession y helpers de sesión/roles
    site-settings-schema.ts   # Esquema Zod y defaults de configuración pública
    site-settings.ts          # Lectura server-only de app_settings
    supabase/                 # Clientes (client, server, admin)
    validations/              # Schemas Zod
supabase/
  migrations/                 # Historial parcial de migraciones (ver SCHEMA_DRIFT.md antes de ejecutar)
tests/                        # Pruebas Playwright (públicas e isolated/)
docs/                         # Especificaciones, planes, pruebas aisladas y evidencias
```

### Rutas consolidadas (redirecciones permanentes 308 en `next.config.ts`)

Las antiguas landings de submarcas y páginas de Nosotros fueron consolidadas en la navegación unificada y redirigen de forma permanente:

- `/black-luxury`, `/black-luxury/inventario` → `/inventario?uso=Residencial` (`/black-luxury/contacto` → `/contacto?brand=luxury`)
- `/black-business`, `/black-business/inventario` → `/inventario?uso=Comercial` (`/black-business/contacto` → `/contacto?brand=business`)
- `/black-industrial`, `/black-industrial/inventario` → `/inventario?uso=Industrial` (`/black-industrial/contacto` → `/contacto?brand=industrial`)
- `/nosotros`, `/nosotros/historia`, `/nosotros/valores` → `/#nosotros`
- `/nosotros/equipo` → `/contacto#equipo`
- `/legal/privacidad` → `/legal/aviso-privacidad` · `/legal/terminos` → `/legal/terminos-condiciones`

### API routes

- `api/public-leads`, `api/leads`, `api/lead-tasks`, `api/lead-activities` — captación y CRM de leads
- `api/properties`, `api/faq-catalog` — inventario y FAQs
- `api/agents`, `api/property-agents` — equipo y asignación de agentes
- `api/document-access/{request,verify,download}` — descarga de documentos con verificación por WhatsApp
- `api/upload` — subida de imágenes y documentos
- `api/settings`, `api/admin/notifications` — configuración y notificaciones
- `api/admin/{login,logout,setup,setup-status}`, `api/admin/account/{email,profile}`, `api/admin/users` — auth y cuenta

## Variables de Entorno

Copiar `.env.example` a `.env.local` y completar los valores:

```bash
cp .env.example .env.local
```

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (anon), segura para el cliente |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (solo server-side, nunca en el bundle del cliente) |
| `ADMIN_SETUP_TOKEN` | Token temporal para crear el primer admin en `/admin/setup`. Rotar/eliminar después |
| `ADMIN_PASSWORD` | Fallback legacy para setup inicial. No usar como login final |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (enlaces de invitación y recuperación) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp del contacto, formato internacional sin `+` |
| `WHATSAPP_ACCESS_TOKEN` | **Requerido en prod.** Token de WhatsApp Cloud API (verificación de documentos) |
| `WHATSAPP_PHONE_NUMBER_ID` | **Requerido en prod.** Phone Number ID de WhatsApp Cloud API |
| `WHATSAPP_VERIFICATION_TEMPLATE_NAME` | **Requerido en prod.** Plantilla aprobada que envía el código |
| `WHATSAPP_TEMPLATE_LANGUAGE` | Idioma de la plantilla (default `es_MX`) |
| `WHATSAPP_GRAPH_API_VERSION` | Versión de Graph API (default `v21.0`) |
| `DOCUMENT_ACCESS_SECRET` | Sal para hashear tokens de acceso a documentos (fallback: service role key) |
| `RESEND_API_KEY` | API key de Resend para emails transaccionales |
| `RESEND_FROM_EMAIL` | Remitente de los emails (ej. `Black Capital <notificaciones@...>`) |
| `NEXT_PUBLIC_POSTHOG_KEY` | Key de PostHog (opcional) |
| `NEXT_PUBLIC_POSTHOG_HOST` | Host de PostHog (opcional) |

> Sin las variables `WHATSAPP_*` el flujo de descarga de documentos protegidos (`/api/document-access/*`) falla en producción con error 502.

## Desarrollo

```bash
npm ci                     # Instalación reproducible desde package-lock.json
npm run dev                # Servidor local en http://localhost:3000
npm run check              # ESLint + TypeScript (tsc --noEmit)
npm run typecheck          # Solo TypeScript sin incremental
npm run lint               # Solo ESLint
npm run build              # Build de producción
npx playwright test        # Tests E2E públicos
npm run test:isolated:unit # Guardas de entorno aislado sin Docker
npm run test:isolated      # Suite E2E completa contra stack Docker local aislado
```

### Base de datos y entorno aislado

> **Importante:** la cadena local de `supabase/migrations/` está incompleta para reconstruir una base virgen idéntica a producción. **No ejecutar** `supabase db push` ni `supabase db reset` contra el proyecto remoto suponiendo equivalencia.

- Para divergencias confirmadas y regeneración de tipos: consultar `supabase/SCHEMA_DRIFT.md` y `docs/verification/2026-10-16-esquema.md`.
- Para levantar el stack local aislado de pruebas (PostgreSQL 17 + Auth + PostgREST + Storage + Kong) con `tests/fixtures/schema-baseline.sql`: consultar `docs/testing/entorno-aislado.md`.

### Primer administrador

1. Definir `ADMIN_SETUP_TOKEN` en el entorno.
2. Ir a `/admin/setup` y crear la cuenta del primer admin usando ese token.
3. Rotar o eliminar `ADMIN_SETUP_TOKEN` después del alta inicial.

## Documentación interna (fuentes de verdad vs. históricos)

**Documentos vigentes:**
- `README.md` — arquitectura, rutas activas, stack y comandos actuales.
- `docs/SPECS.md` — especificación vigente de producto, diseño, decisiones y experiencia motion/visualización (marquee, contadores, texto hero, GSAP ScrollTrigger, gráficas SVG interactivas y escena 3D WebGL).
- `docs/PLAN.md` — plan y roadmap activo de implementación.
- `docs/content/matriz-contenido.md` — contrato de contenido administrable en `app_settings`.
- `docs/testing/entorno-aislado.md` — procedimiento y guardas del stack Docker aislado.
- `supabase/SCHEMA_DRIFT.md` — estado de divergencias de esquema y reglas de sincronización.
- `COPY-SCOREBOARD.md` — criterios editoriales y estado por superficie pública.

**Registros históricos / ciclos cerrados** (se conservan como trazabilidad; sus restricciones de diseño previas fueron superadas):
- `docs/superpowers/{specs,plans}/2026-10-09-alternativa-black-*.md`
- `docs/superpowers/{specs,plans}/2026-10-16-preparacion-black-capital.md`
- `docs/verification/2026-10-16-*.md`

## Deploy

El proyecto se despliega en Vercel al hacer push a la rama `main`. Los despliegues Preview operan en modo solo lectura (`VERCEL_ENV === "preview"`) para impedir escrituras sobre servicios potencialmente compartidos con producción.

## Seguridad

- La API de escritura usa `SUPABASE_SERVICE_ROLE_KEY` (nunca expuesto al cliente).
- Las rutas `/admin` se protegen server-side con `requireAdminSession()` en el layout del grupo `(admin)`, con control de acceso por rol (`admin` / `agent`).
- Autenticación de usuarios vía Supabase Auth (login, recuperación y cambio de contraseña).
- Validación con Zod, incluyendo bloqueo de emails desechables.
- Row Level Security en Supabase.
- Descarga de documentos protegidos con verificación de identidad por WhatsApp y tokens hasheados (`DOCUMENT_ACCESS_SECRET`).

## Licencia

Privado. Todos los derechos reservados — Black Capital.
