# COPY-SCOREBOARD — Black Capital

> Loop de reescritura página por página. Regla: una página solo pasa a la siguiente cuando obtiene **10/10 ✅**.

## Rúbrica 10/10

Cada página suma 1 punto por criterio cumplido:

1. **Claridad inmediata:** se entiende la propuesta en menos de 10 segundos.
2. **Lenguaje de cliente:** usa palabras naturales para comprador, vendedor, arrendatario o inversionista.
3. **Beneficio visible:** traduce features/proceso a resultado práctico.
4. **CTA claro:** verbo + siguiente paso concreto + baja fricción.
5. **Sin verbose:** frases cortas, una idea por bloque, sin relleno.
6. **Baja repetición:** no abusa de `activo`, `operación`, `ruta`, `valor comercial`, `criterios`.
7. **Confianza local:** mantiene Tijuana/Baja California cuando aporta contexto.
8. **Claims seguros:** no promete precio, venta rápida, plusvalía, crédito, demanda ni resultados no comprobados.
9. **Tono premium sobrio:** serio y elegante sin sonar legalista, frío ni vendehumo.
10. **Coherencia UI/SEO:** copy encaja en componentes existentes y conserva keywords útiles.

## Scoreboard por página

| Orden | Página / unidad | Archivos principales | Score | Estado | Notas |
|---:|---|---|---:|---|---|
| 1 | Home | `src/app/(public)/page.tsx`, `src/components/home/*` | 10/10 ✅ | COMPLETADA | Hero claro, FAQs cortas, CTAs concretos, jerga reducida; sin claims no comprobados. Marquee obligatorio y tests alineados en `docs/PLAN.md`. |
| 2 | Inventario | `src/app/(public)/inventario/page.tsx`, `src/components/public/catalog-filter.tsx` | 10/10 ✅ | COMPLETADA | Hero y empty state claros; filtros por uso/operación/zona/moneda con microcopy directo; absorbe antiguos segmentos Residencial/Comercial/Industrial. |
| 3 | Ficha de propiedad | `src/app/(public)/inventario/[slug]/page.tsx`, `src/components/property/*` | 10/10 ✅ | COMPLETADA | Microcopy de ficha, documentos y FAQ simplificado; claims financieros/legales suavizados. |
| 4 | Propietarios | `src/app/(public)/propietarios/page.tsx`, `src/components/public/owner-journey.tsx` | 10/10 ✅ | COMPLETADA | Propuesta venta/renta, proceso de 4 pasos y formulario directo con contexto conservado. |
| 5 | Contacto | `src/app/(public)/contacto/page.tsx`, `src/components/public/contact-lead-form.tsx` | 10/10 ✅ | COMPLETADA | Canales directos, sección `#equipo` consolidada y formulario natural sin jerga crítica. |
| 6 | Herramientas | `src/app/(public)/herramientas/page.tsx`, `src/components/tools/*` | 10/10 ✅ | COMPLETADA | Titulares directos, cálculos declarados como estimaciones orientativas, CTA de orientación. |
| 7 | Legales | `src/app/(public)/legal/*/page.tsx` | 10/10 ✅ | COMPLETADA | Textos legales más cortos y claros sin cambiar el fondo; único “garantiza” queda en disclaimer legal negativo. |
| 8 | Navegación/Footer/Global | `src/components/layout/*`, metadata, `src/components/blocks/*` | 10/10 ✅ | COMPLETADA | Footer, metadata, navegación unificada, CTAs globales y bloques compartidos alineados. |
| — | *Nosotros (histórico)* | Redirecciones 308 en `next.config.ts` | — | CONSOLIDADA | `/nosotros`, `/nosotros/historia` y `/nosotros/valores` redirigen a `/#nosotros`; `/nosotros/equipo` a `/contacto#equipo` (commit `9ad05ee`). |
| — | *Submarcas `/black-*` (histórico)* | Redirecciones 308 en `next.config.ts` | — | CONSOLIDADA | `src/lib/sub-brand-config.tsx` y `/black-*` retirados en `9ad05ee`; redirigen a `/inventario?uso=*` y `/contacto?brand=*`. |

## Registro de iteraciones

- 2026-07-02 · Scoreboard creado. Se inicia por Home.
- 2026-07-02 · Todas las unidades públicas quedan en 10/10 antes de commit.
- 2026-07-02 · Verificación en navegador real detectó headings combinados sin espacio accesible; se corrigió con `aria-label`.
- 2026-12-17 · Scoreboard sincronizado con la arquitectura actual de rutas (`9ad05ee` agregó `/propietarios` y consolidó `/black-*` y `/nosotros/*` en redirecciones 308) y con la auditoría posterior a `8daa2b1`.
