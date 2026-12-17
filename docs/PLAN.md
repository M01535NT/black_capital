# Black Capital — Plan de Implementación y Roadmap (`PLAN`)

**Última actualización:** 17 de diciembre de 2026  
**Estado:** Implementado en código — verificación runtime (`npm ci`, `npm run check`, `build`, Playwright) pendiente en entorno con acceso a `registry.npmjs.org`  
**Especificación y decisiones:** `docs/SPECS.md`

**Objetivo:** Restaurar el marquee obligatorio en portada, elevar las animaciones de texto del hero y los contadores numéricos, desplegar coreografía de scroll real con GSAP + ScrollTrigger (sin secuestrar el scroll), incorporar visualizaciones financieras y de corredores, e integrar una escena 3D arquitectónica progresiva en WebGL, manteniendo intactos el sistema visual (`#0B0E11` / `#1E2329` / `#F0B90B` / IBM Plex Sans), la accesibilidad (`prefers-reduced-motion`), el rendimiento móvil y la suite de pruebas Playwright.

**Nota de stack y cero deriva de lockfile:**
- Se conservan `gsap` (`^3.15.0`) y `framer-motion` (`^12.34.3`) ya bloqueados en `package-lock.json`.
- Las gráficas financieras y el mapa interactivo de corredores utilizan un motor matemático SVG propio (`src/lib/chart-math.ts`, escalas + curvas monótonas Fritsch-Carlson + arcos radiales) y la escena 3D arquitectónica utiliza **WebGL nativo con shaders GLSL** (`ArchitecturalTerrainCanvas.tsx`). Esto evita añadir ~170 KB de bundle y mantiene `package.json`/`package-lock.json` 100 % sincronizados para `npm ci` en Vercel. Si en el futuro se requieren modelos `.glb` o grafos D3 complejos, ambos módulos están encapsulados para migrar a `three` / `d3-*`.

---

## Decisiones integradas (ver detalle en `docs/SPECS.md`)

- [x] Enlazar `/herramientas` en `Footer` (Explorar) y `NavOverlay` móvil.
- [x] Conservar `*HeroTitle` / `*HeroSubtitle` intactos en `/admin/settings` durante este ciclo.
- [x] Montar el lienzo 3D arquitectónico (`ArchitecturalTerrainLoader`) en `ClosingCTA` / `CtaBanner` con carga diferida y fallback SVG.

---

## Estado de ejecución por fase

- [x] **Fase 1 — Base técnica y registro central GSAP:** `src/lib/gsap-register.ts`, `ScrollProgress.tsx` en `#F0B90B` plano, limpieza de preconnect obsoleto en `src/app/layout.tsx` y comentario obsoleto en `investment-calculators.tsx`.
- [x] **Fase 2 — Marquee obligatorio (Hero + Voces en `#nosotros`):** `marquee.tsx` mejorado (pausa en `:hover`/`:focus-within`, clones `aria-hidden` + `inert`, boost opcional por velocidad de scroll vía GSAP, degradación estática en `reduced-motion`), restaurado en `HomeHero.tsx` (`data-hero-marquee`) y `MethodologyStack.tsx`.
- [x] **Fase 3 — Texto cinético del Hero + Contadores animados:** `text-animate.tsx` con variante `mask-rise` (`overflow-y-clip`), parallax de salida GSAP en `HomeHero.tsx`, `number-ticker.tsx` sin salto inicial y con modo reactivo (`currency`/`percent`) aplicado a `StatsGrid.tsx`, `MortgageCalculator` e `investment-calculators.tsx`.
- [x] **Fase 4 — Coreografía GSAP + ScrollTrigger (cero `.pin-spacer`):** `CinematicImage.tsx` con intensidad configurable + `revealClip`, parallax interno 4:5 en `ToolsSection.tsx`, `ScrollProgressRail.tsx` en `StatsGrid` y en los 4 pasos de `OwnerJourney` (`/propietarios`), entrada escalonada en `FeaturedTrack.tsx`.
- [x] **Fase 5 — Visualizaciones interactivas SVG:** `src/lib/chart-math.ts`, 4 gráficas financieras reactivas (`MortgageAmortizationChart`, `RoiProjectionChart`, `FlippingWaterfallChart`, `IsaiSensitivityChart`), `getCorridorCounts()` en `src/lib/home-metrics.ts` y mapa interactivo `BajaCorridorsMap.tsx` integrado en portada (`#corredores`).
- [x] **Fase 6 — Escena 3D WebGL arquitectónica progresiva:** `ArchitecturalTerrainCanvas.tsx` (GLSL wireframe + crestas `#F0B90B`, puntero suavizado, progreso scroll GSAP, pausa offscreen/pestaña oculta, DPR <= 1.5, cleanup WebGL) y `ArchitecturalTerrainLoader.tsx` (`next/dynamic`, `IntersectionObserver`, fallback SVG estático en móvil/reduced-motion) montado en `CtaBanner` / `ClosingCTA`.
- [x] **Fase 7a — Sincronización de tests Playwright:** actualizado `tests/mobile-home-layout.spec.ts` y creada `tests/motion-visualizations.spec.ts`.
- [ ] **Fase 7b — Ejecución runtime (`npm ci && npm run check && npm run build && npx playwright test`):** bloqueada en la VM remota por ausencia de DNS hacia `registry.npmjs.org` (`EAI_AGAIN`). Ejecutar localmente o en CI/Vercel Preview al desplegar.
