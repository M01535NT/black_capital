# Contenido administrable — estado actual y primer incremento

> **Actualización 2026-12-17:** Tras la consolidación de rutas públicas (commit `9ad05ee`), las landings separadas `/black-luxury`, `/black-business` y `/black-industrial` pasaron a ser redirecciones permanentes 308 hacia `/inventario?uso=...`. Esta matriz refleja los consumidores reales vigentes en código.

Se conectan los campos ofrecidos por el panel `/admin/settings` sin incorporar un CMS general ni modificar contenido empresarial no confirmado.

| Campo / claves | Editor y fuente | Consumidores públicos vigentes | Validación y respaldo |
|---|---|---|---|
| Teléfono `contactPhone` | Admin; `app_settings.site` | Contacto, footer, menú móvil, CTA de cierre y teléfono alternativo de ficha | 10–15 dígitos; formato visible conservado y enlace normalizado. Default central (`contact-config.ts`) si falta/es inválido |
| Correo `contactEmail` | Admin; misma fila | Contacto, footer, referencias de contacto legales y datos estructurados (`JsonLd`) | Email válido, máximo 254 caracteres; default central |
| Dirección `contactAddress` | Admin; misma fila | Contacto, footer, enlace de mapa y datos estructurados (`JsonLd`) | Texto de 1–500 caracteres; default central |
| Mensaje `whatsAppTemplate` | Admin; misma fila | Menú móvil, footer, contacto y CTA de cierre | Texto de 1–1000 caracteres, codificado para URL |
| Títulos/subtítulos `*HeroTitle` / `*HeroSubtitle` (Luxury, Business, Industrial) | Admin (`/admin/settings`); mismas claves conservadas en `site-settings-schema.ts` | **Sin consumidor público activo** tras la consolidación de `/black-*` en 308 hacia `/inventario?uso=...` (commit `9ad05ee`) | Texto, nunca HTML; límites 180/600; defaults conservados por compatibilidad de esquema. **Decisión pendiente:** reconectar al encabezado filtrado de `/inventario?uso=...` o retirar del formulario admin en una fase posterior |
| `heroImageUrl` | Admin; misma fila | Portada (`HomeHero.tsx`) y respaldo del video | Archivo local o HTTPS de proveedores permitidos, sin credenciales ni esquema inseguro; `/home-hero-bg.webp` si falta |
| `heroVideoUrl` | Admin; misma fila | Portada (`HomeHero.tsx`) | Archivo MP4/WebM local o HTTPS de Supabase/Cloudinary. YouTube no se trata como archivo; placeholder del panel actualizado. Imagen ante error o `prefers-reduced-motion` |

## Contrato de persistencia

El esquema compartido (`src/lib/site-settings-schema.ts`) valida el POST en el servidor y descarta claves ajenas al leer datos persistidos. Una actualización inválida no cambia la fila. La lectura solo expone la proyección pública permitida; el acceso privilegiado permanece en un módulo `server-only` (`src/lib/site-settings.ts`).

La caché React es únicamente por render para deduplicar lecturas. Tras guardar se invalidan las rutas del layout; un visitante nuevo observa los ajustes sin depender del almacenamiento local del editor. Un fallo remoto se anuncia como error y conserva el formulario; no muestra guardado exitoso.

La lectura pública usa defaults ante una indisponibilidad; el POST no puede usar ese respaldo como estado anterior. Si falla la lectura real, devuelve 503 antes de intentar guardar, conservando la fila. Se comprobó retirando temporalmente el permiso de lectura del cliente privilegiado exclusivamente en el stack local y restaurándolo al terminar.

## Contenido que conserva su módulo o requiere otra decisión

- Propiedades, agentes asociados a fichas y FAQ mantienen sus módulos actuales.
- Redes, horarios, estadísticas/indicadores, testimonios (marquee de voces en `#nosotros`), narrativa de método y presentación del equipo (`#nosotros` y `/contacto#equipo`) siguen en código (los indicadores `Propiedades` y `Asesores` leen conteos públicos reales de Supabase vía `src/lib/home-metrics.ts`).
- Los textos legales no se reescriben; sus datos de contacto se mantienen coherentes con el teléfono/correo configurado.
- Preferencias de cuenta, sincronización de equipo público, nuevos proveedores multimedia y edición de textos legales quedan fuera de este incremento.

La vista previa de Vercel es de solo lectura: no permite guardar ni usar administración porque el proyecto hereda variables de servicios que podrían ser productivos. Los cambios se probaron contra el stack local aislado.
