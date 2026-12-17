# SCHEMA DRIFT — Historial de divergencias

## Verificación de 16 de octubre de 2026

Se contrastaron catálogos y tipos con el proyecto remoto, sin leer filas de negocio ni ejecutar escrituras. Hay 12 tablas públicas con RLS y 11 entradas de migración remota. El remoto contiene `admin_access_requests` y las tablas operativas; no contiene `system_logs`. Los tipos se regeneraron desde ese esquema. La cadena local sigue incompleta para una base virgen; no ejecutar sus migraciones suponiendo equivalencia con producción.

La evidencia actual y las acciones separadas de migración están en `docs/verification/2026-10-16-esquema.md`. Las afirmaciones posteriores de este archivo describen revisiones históricas; no sustituyen ese contraste.

Este documento explica por qué las migraciones locales difieren del
schema real en producción (ref `tewfdfmicifpdecxcpfy`).

## TL;DR

La DB de Supabase **no se construyó con `supabase db push`**. Fue
modificada a mano desde el Dashboard (SQL Editor) y/o con `psql` directo.
El proyecto no tiene un historial `_supabase_migrations` confiable, y
varias migraciones locales describen un schema distinto al aplicado.

**Esto NO es un problema operacional** — la app funciona. Pero significa
que `supabase db reset` en una DB virgen produciría un schema diferente
al de producción.

## Cronología de fixes

| Fecha | Acción | Migración |
|---|---|---|
| 2026-02-24 | Migración inicial: `add_cover_image.sql` | aplicada |
| 2026-05-12 | Migración `create_agents.sql` | aplicada |
| 2026-05-12 | Migración `property_agents.sql` | aplicada |
| 2026-05-27 | Migración `create_properties.sql` original | **NO aplicada completa** (ver abajo) |
| 2026-05-27 | Migración `document_leads.sql` | aplicada |
| 2026-05-27 | Migración `lead_assigned_agent.sql` | aplicada |
| 2026-05-27 | Migración `restrict_admin_rls.sql` original | aplicada con policies permisivas |
| 2026-06-05 | `20260605_fix_rls_policies.sql` | aplicada (cierra agujeros) |
| 2026-06-05 | `20260605_fix_storage_policies.sql` | aplicada (quita upload anónimo) |
| 2026-06-05 | `20260605_fix_leads_policies.sql` | aplicada (limpia duplicados) |
| 2026-06-05 | `20260605_add_updated_at_triggers.sql` | aplicada (triggers que faltaban) |
| 2026-06-05 | `20260605_drop_system_logs.sql` | aplicada (tabla huérfana) |
| 2026-06-07 | `20260607223117_harden_public_rls_and_storage.sql` | aplicada (cierra policies directas y listing de bucket público) |
| 2026-06-07 | `20260607223152_explicit_leads_denial_and_property_agent_index.sql` | aplicada (denegación explícita de leads e índice de `property_agents.agent_id`) |

## Estado auditado 2026-06-07 (histórico)

> **Actualización 2026-10-16:** El contraste posterior detectó que el bucket privado `secure-brochures` aún conservaba políticas amplias para usuarios `authenticated` en remoto. La migración correctiva `supabase/migrations/20261016205400_restrict_private_document_storage.sql` está verificada en el stack local aislado y **pendiente de liberación controlada en producción** (ver `docs/verification/2026-10-16-permisos.md`).

Supabase Advisors queda sin avisos de seguridad después de las migraciones
`20260607223117_*` y `20260607223152_*`.

Modelo de referencia:

- Lectura pública permitida:
  - `properties`: solo `status = 'Available'`.
  - `agents`: solo `is_active = true`.
  - `property_agents`: solo relaciones de propiedades disponibles.
- `leads`: sin acceso directo desde `anon`/`authenticated`; se insertan y
  administran mediante API routes con `SUPABASE_SERVICE_ROLE_KEY`.
- Storage:
  - El bucket `public` sirve URLs públicas por configuración de bucket, pero
    ya no expone policies amplias de listado sobre `storage.objects`.
  - `secure-brochures` permanece privado (acceso restringido a `service_role` una vez aplicada la migración pendiente `20261016205400_*`).

## Drift original (pre 2026-06-05)

### `properties` — diff entre local y remoto

| Atributo | Local (original) | Remoto (real) | Acción |
|---|---|---|---|
| Columna `attributes` JSONB | ✅ declarada | ❌ no existe | Remoto es la verdad |
| Columna `custom_attributes` JSONB | ✅ declarada | ✅ existe | OK |
| Columna `price_mxn` BIGINT | ✅ declarada | ❌ no existe | Remoto es la verdad |
| Columna `address` | TEXT | **JSONB** | Remoto es la verdad |
| Columna `cover_image` | TEXT | TEXT | OK |
| Columna `documents` | JSONB default `[]` | JSONB default `'[]'::jsonb` | Equivalente |
| Trigger `updated_at` | ✅ declarado | ❌ no existía | Agregado en 20260605_add_updated_at_triggers |
| Índice `idx_properties_property_use` | ✅ declarado | ❌ no existe | Remoto es la verdad |
| Índice `idx_properties_is_featured` | ✅ declarado | ❌ no existe | Remoto es la verdad |
| Índice `idx_properties_created_at` | ✅ declarado | ❌ no existe | Remoto es la verdad |
| Índice `idx_properties_slug` | ✅ declarado | ❌ no existe | Remoto es la verdad |
| RLS policies | 2 (Authenticated all, Public read) | 4 (mezcladas) | Limpio en 20260605_fix_rls_policies |

### `leads` — diff entre local y remoto

| Atributo | Local | Remoto | Acción |
|---|---|---|---|
| Policies | 2 | 5 (3 duplicadas) | Limpio en 20260605_fix_leads_policies |

### `agents`, `property_agents` — RLS permisiva

Policies `roles: {public}` + `cmd: ALL` permitían INSERT/UPDATE/DELETE
anónimo. Arreglado en 20260605_fix_rls_policies.

### Storage — upload anónimo + secure-brochures público

- Bucket `public` permitía INSERT con `roles: {anon}`. Arreglado en
  20260605_fix_storage_policies.
- Bucket `secure-brochures` (public=false) tenía SELECT público de facto.
  Arreglado en 20260605_fix_storage_policies (y endurecido para `authenticated` en `20261016205400_restrict_private_document_storage.sql`, pendiente de prod).

### Tabla huérfana `system_logs`

Existía en la DB sin estar en ninguna migración local. El código nunca
la usaba. Eliminada en 20260605_drop_system_logs.

## Cómo se mantiene sincronizado (reglas vigentes)

1. **Tipos TypeScript:** `src/types/database.types.ts` se regenera desde el
   esquema remoto confirmado con `supabase gen types typescript --linked --schema public`
   (nunca a mano), revisando el diff antes de sobrescribir.

2. **No usar `supabase db push` ni `supabase db reset` sobre la cadena local:**
   como se documenta al inicio de este archivo y en `docs/verification/2026-10-16-esquema.md`,
   `supabase/migrations/` omite baselines históricos (`001_initial_schema`, `002_rls_policies_and_storage`,
   `admin_access_requests`), por lo que `db reset` o `db diff` no producen equivalencia con producción.

3. **Cambios futuros de esquema:** toda migración productiva debe ensayarse
   primero en el stack local aislado (`docs/testing/entorno-aislado.md`),
   documentar precondiciones/rollback y aplicarse como liberación controlada.

## Para un dev nuevo

1. Clonar el repo e instalar dependencias reproducibles (`npm ci`).
2. Para levantar una base local compatible para desarrollo/pruebas aisladas,
   **no ejecutar `supabase db reset`**: seguir `docs/testing/entorno-aislado.md`,
   que inicializa PostgreSQL 17 + Auth + PostgREST + Storage + Kong con
   `tests/fixtures/schema-baseline.sql`.
3. Solo si necesitas regenerar tipos desde remoto (lectura de metadata):
   vincular `supabase link --project-ref tewfdfmicifpdecxcpfy` y generar a un
   archivo temporal fuera de `tsconfig` para revisar el diff antes de actualizar
   `src/types/database.types.ts`.
