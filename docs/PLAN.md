# Black Capital — Plan de Implementación y Roadmap (`PLAN`)

**Última actualización:** 17 de diciembre de 2026  
**Estado:** Implementado en código y compilando en Vercel Preview (`prueba-systemdesign`) — suites Playwright E2E pendientes de ejecución local/CI con acceso a `registry.npmjs.org`  
**Especificación y decisiones:** `docs/SPECS.md`

**Objetivo:** Restaurar el marquee obligatorio en portada, elevar las animaciones de texto del hero y los contadores numéricos, desplegar coreografía de scroll real con GSAP + ScrollTrigger (sin secuestrar el scroll), incorporar visualizaciones financieras y de corredores, integrar una escena 3D arquitectónica progresiva en WebGL y fusionar toda la experiencia pública con la arquitectura visual de **Polar Orbit** (`#090909` / `#111111` / `#181818` / `#212121`, píldoras `rounded-full`, titulares bitono y moderación del oro `#F0B90B`), manteniendo `IBM Plex Sans`, la accesibilidad (`prefers-reduced-motion`), el rendimiento móvil y la suite de pruebas Playwright.

**Nota de stack y cero deriva de lockfile:**
- Se conservan `gsap` (`^3.15.0`) y `framer-motion` (`^12.34.3`) ya bloqueados en `package-lock.json`.
- Las gráficas financieras y el mapa interactivo de corredores utilizan un motor matemático SVG propio (`src/lib/chart-math.ts`, escalas + curvas monótonas Fritsch-Carlson + arcos radiales) y la escena 3D arquitectónica utiliza **WebGL nativo con shaders GLSL** (`ArchitecturalTerrainCanvas.tsx`). Esto evita añadir ~170 KB de bundle y mantiene `package.json`/`package-lock.json` 100 % sincronizados para `npm ci` en Vercel. Si en el futuro se requieren modelos `.glb` o grafos D3 complejos, ambos módulos están encapsulados para migrar a `three` / `d3-*`.

---

## Decisiones integradas (ver detalle en `docs/SPECS.md`)

- [x] Enlazar `/herramientas` en `Footer` (Explorar) y `NavOverlay` móvil.
- [x] Conservar `*HeroTitle` / `*HeroSubtitle` intactos en `/admin/settings` durante este ciclo.
- [x] Montar el lienzo 3D arquitectónico (`ArchitecturalTerrainLoader`) en `ClosingCTA` / `CtaBanner` con carga diferida y fallback SVG.
- [x] Fusionar la experiencia pública con **Polar Orbit** (`polar.sh` / Mobbin) preservando `#F0B90B`, `IBM Plex Sans`, marquees, GSAP, gráficas y WebGL.

---

## Estado de ejecución por fase

- [x] **Fase 1 — Base técnica y registro central GSAP:** `src/lib/gsap-register.ts`, `ScrollProgress.tsx` en `#F0B90B` plano, limpieza de preconnect obsoleto en `src/app/layout.tsx` y comentario obsoleto en `investment-calculators.tsx`.
- [x] **Fase 2 — Marquee obligatorio (Hero + Voces en `#nosotros`):** `marquee.tsx` mejorado (pausa en `:hover`/`:focus-within`, clones `aria-hidden` + `inert`, boost opcional por velocidad de scroll vía GSAP, degradación estática en `reduced-motion`), restaurado en `HomeHero.tsx` (`data-hero-marquee`) y `MethodologyStack.tsx`.
- [x] **Fase 3 — Texto cinético del Hero + Contadores animados:** `text-animate.tsx` con variante `mask-rise` (`overflow-y-clip`), parallax de salida GSAP en `HomeHero.tsx`, `number-ticker.tsx` sin salto inicial y con modo reactivo (`currency`/`percent`) aplicado a `StatsGrid.tsx`, `MortgageCalculator` e `investment-calculators.tsx`.
- [x] **Fase 4 — Coreografía GSAP + ScrollTrigger (cero `.pin-spacer`):** `CinematicImage.tsx` con intensidad configurable + `revealClip`, parallax interno 4:5 en `ToolsSection.tsx`, `ScrollProgressRail.tsx` en `StatsGrid` y en los 4 pasos de `OwnerJourney` (`/propietarios`), entrada escalonada en `FeaturedTrack.tsx`.
- [x] **Fase 5 — Visualizaciones interactivas SVG:** `src/lib/chart-math.ts`, 4 gráficas financieras reactivas (`MortgageAmortizationChart`, `RoiProjectionChart`, `FlippingWaterfallChart`, `IsaiSensitivityChart`), `getCorridorCounts()` en `src/lib/home-metrics.ts` y mapa interactivo `BajaCorridorsMap.tsx` integrado en portada (`#corredores`).
- [x] **Fase 6 — Escena 3D WebGL arquitectónica progresiva:** `ArchitecturalTerrainCanvas.tsx` (GLSL wireframe + crestas `#F0B90B`, puntero suavizado, progreso scroll GSAP, pausa offscreen/pestaña oculta, DPR <= 1.5, cleanup WebGL) y `ArchitecturalTerrainLoader.tsx` (`next/dynamic`, `IntersectionObserver`, fallback SVG estático en móvil/reduced-motion) montado en `CtaBanner` / `ClosingCTA`.
- [x] **Fase 7a — Sincronización de tests Playwright:** actualizado `tests/mobile-home-layout.spec.ts` y creada `tests/motion-visualizations.spec.ts`.
- [x] **Fase 8 — Fusión con Polar Orbit SysDesign (`polar.sh`):** rampa carbón acromática (`#090909` / `#111111` / `#141414` / `#181818` / `#212121`), navegación centrada con píldoras fantasma y CTA blanca, ritmo de bandas alternadas en portada, titulares bitono (`#F5F5F5` + `#858585`), controles/filtros/tabs `rounded-full` y contenedores `rounded-2xl`/`rounded-3xl` en toda la experiencia pública, calculadoras, gráficas y terreno WebGL.
- [ ] **Fase 7b — Ejecución runtime Playwright (`npx playwright test`):** bloqueada en la VM remota por ausencia de DNS hacia `registry.npmjs.org` (`EAI_AGAIN`); compilación TypeScript + Next.js validada vía Vercel Preview en `prueba-systemdesign`.
