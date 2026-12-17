# Black Capital — Especificación de Diseño, Motion y Visualización (`SPECS`)

Última actualización: 17 de diciembre de 2026.  
Estado: **Fuente de verdad vigente de experiencia visual, movimiento, visualización y decisiones arquitectónicas**.  
Plan de ejecución y checklist: `docs/PLAN.md`.

## Decisiones aprobadas (2026-12-17)

1. **Descubribilidad de `/herramientas`:** se agrega enlace a `/herramientas` en el `Footer` (columna Explorar) y en el menú móvil (`NavOverlay`) para dar acceso directo a las calculadoras SVG interactivas sin recargar la barra superior de escritorio.
2. **Claves `*HeroTitle` / `*HeroSubtitle` en `/admin/settings`:** permanecen intactas y validadas en esquema por compatibilidad durante este ciclo (sin consumidor público tras los redirects 308 de `/black-*`); su reconexión o retiro se evaluará aparte.
3. **Ubicación focal de la escena 3D WebGL:** terreno arquitectónico topográfico montado con carga diferida (`next/dynamic` + `IntersectionObserver`) en la banda de cierre (`ClosingCTA` / `CtaBanner`) para proteger el LCP de la fotografía protagonista del Hero.
4. **Fusión del sistema de diseño con Polar Orbit (`polar.sh` / referencia Mobbin):** se adopta la rampa oscura acromática carbón, geometría de píldoras (`rounded-full`) y contenedores amplios (`rounded-2xl` / `rounded-3xl`), titulares bitono (`#F5F5F5` + `#858585`), navegación superior centrada con píldoras fantasma y alternancia rítmica de bandas (`#090909` / `#111111`), preservando intacta la identidad Black Capital (`#F0B90B` / `#FCD535` con moderación quirúrgica), la tipografía `IBM Plex Sans` y el 100 % de las animaciones, marquees, GSAP, gráficas y escena 3D WebGL.

## 1. Propósito y lectura de diseño

Esta especificación resuelve las contradicciones heredadas entre los ciclos anteriores (`Alternativa-Black-1`, `Alternativa-Black-2`, `preparacion-black-capital`, `626a8c1`, `9ad05ee`, `edf60cb` y `8daa2b1`) y fija el estándar único de diseño visual (**Black Capital × Polar Orbit**), movimiento, interacción y visualización de datos.

- **Sistema visual vigente (Black Capital × Polar Orbit):**
  - **Rampa oscura acromática carbón (Polar Orbit):** lienzo base `#090909` (`polar-950`), bandas alternadas y superficies de contraste `#111111` (`polar-900`), tarjetas `#141414` / `#181818` (`polar-800`), líneas divisorias 1 px `#212121` (`polar-700`) y bordes interactivos `#2A2A2A` (`polar-600`).
  - **Jerarquía de tinta:** texto principal `#F5F5F5` / `#FFFFFF`, subtítulo bitono `#858585`, cuerpo secundario `#9E9E9E` y metadatos técnicos/mono `#757575`.
  - **Firma Black Capital (uso quirúrgico):** oro plano `#F0B90B` (hover `#FCD535`) reservado para énfasis editorial del Hero (`"como debe ser."`), CTAs primarios de conversión, logotipo, precios, rieles GSAP, series principales de gráficas, crestas del terreno 3D y puntos separadores del marquee; estados semánticos `#0ECB81` (positivo) y `#F6465D` (negativo).
  - **Tipografía y geometría:** `IBM Plex Sans` autoalojada (`@fontsource/ibm-plex-sans`) con peso editorial contenido (`400–500`, tracking `-0.025em` a `-0.03em`) en titulares display, `tabular-nums` en todas las cifras, `font-mono` en índices/etiquetas técnicas, píldoras `rounded-full` en botones/filtros/tabs/navegación y radios `rounded-2xl` / `rounded-3xl` en tarjetas, gráficas y formularios.
- **Rutas públicas vigentes:** `/`, `/inventario`, `/inventario/[slug]`, `/propietarios`, `/herramientas`, `/contacto`, `/legal/*` (las antiguas `/black-*` y `/nosotros/*` permanecen como redirecciones 308 en `next.config.ts`).
- **Tono de movimiento:** Precisión arquitectónica y editorial (`cubic-bezier(0.22, 1, 0.36, 1)`). Las animaciones comunican jerarquía, profundidad espacial y datos financieros reales; nunca saturan con "brillos AI", tarjetas anidadas ni secuestro del scroll.

## 2. Requisitos obligatorios de producto

### 2.1 Marquee continuo (OBLIGATORIO — no negociable)
El marquee **no puede retirarse** en pases de limpieza visual. Debe mantenerse en dos superficies clave de la portada:
1. **Franja continua del Hero (`HomeHero.tsx`, `data-hero-marquee`):** cinta horizontal pausable en la base del hero con los corredores inmobiliarios de Baja California y pilares operativos (clicable hacia `/inventario` filtrado por zona/uso o rótulo editorial limpio), con máscaras de desvanecimiento lateral y reacción sutil opcional a la velocidad del scroll mediante GSAP.
2. **Voces de clientes (`MethodologyStack.tsx`, sección `#nosotros`):** cinta horizontal pausable dentro de `role="region" aria-label="Voces de clientes Black Capital"`, con `blockquote` en la pista principal y `div role="presentation"` en las copias clonadas (`data-marquee-clone="true"`, `aria-hidden="true"`).

**Reglas de accesibilidad y rendimiento del marquee:**
- Pausa en `:hover` y `:focus-within`.
- Copias duplicadas estrictamente con `aria-hidden="true"` y `data-marquee-clone="true"`.
- Con `prefers-reduced-motion: reduce`, detiene la animación CSS y presenta los elementos legibles sin desbordamiento horizontal (`scrollWidth <= innerWidth + 2`).

### 2.2 Animaciones de texto en el Hero (`HomeHero.tsx`)
- Titular principal (`"Tu propiedad, vendida como debe ser."` con `aria-label` completo) con revelación cinética por línea/palabra mediante máscara (`clip-path` + `translateY` sobre `ease-out` `cubic-bezier(0.22, 1, 0.36, 1)`), sin recortes en anchos de `320px` y `1024px`.
- Entrada orquestada del subtítulo y CTAs (`ShimmerButton` + enlace secundario) terminando en `< 900ms` para proteger la velocidad percibida.
- Desplazamiento de profundidad ligado al scroll (`GSAP ScrollTrigger`, `scrub`) sobre la capa fotográfica (`CinematicImage`) y el bloque tipográfico al salir del hero.

### 2.3 Números contadores animados (`NumberTicker` y cifras reactivas)
- **Portada (`StatsGrid` en `#nosotros`):** los 4 indicadores reales (`Propiedades`, `Sectores`, `Ciudades`, `Asesores`, alimentados por `src/lib/home-metrics.ts`) deben animarse suavemente al entrar en pantalla **sin parpadeo inicial** (`valor -> 0 -> valor`), manteniendo `.sr-only` con el valor exacto para accesibilidad y pruebas.
- **Calculadoras (`/herramientas` e `/inventario/[slug]`):** los resultados destacados (mensualidad estimada, ROI neto / cap rate, utilidad estimada, ISAI) deben interpolar numéricamente en tiempo real con `tabular-nums` cuando el usuario ajusta sliders o campos.

### 2.4 Coreografía con GSAP + ScrollTrigger
- Centralizar registro y ciclo de vida en un helper cliente (`gsap.registerPlugin(ScrollTrigger)` + `gsap.context()` + `gsap.matchMedia()`).
- **Prohibido secuestrar el scroll nativo** y **prohibido inyectar `.pin-spacer`** que rompa la lectura natural o `tests/cinematic-experience.spec.ts`. Para composiciones fijas se utiliza CSS `position: sticky` combinado con `ScrollTrigger` en modo `scrub`.
- **Aplicaciones concretas:**
  1. **Hero (`HomeHero.tsx`):** parallax de plano fotográfico + profundidad tipográfica al desplazarse.
  2. **Tres mercados (`ToolsSection.tsx`):** parallax interno independiente en las 3 fotografías `4:5` (`Residencial`, `Comercial`, `Industrial`) y revelación limpia por `clip-path` al entrar en viewport.
  3. **Método (`MethodologyStack.tsx` — `#nosotros`):** barra/riel dorado de progreso ligado al scroll (`scaleX` / `scaleY`, `scrub`) recorriendo los 3 pilares operativos + revelado coordinado.
  4. **Proceso de propietarios (`OwnerJourney` en `/propietarios`):** línea de progreso vertical dorada ligada al scroll a lo largo de los 4 pasos (`01 Valuación` → `04 Cierre`) sincronizada con el formulario sticky.
  5. **Barra global (`ScrollProgress.tsx`):** alinear color plano `#F0B90B` (sin brillo dorado legacy).

### 2.5 Visualizaciones interactivas de datos (`src/lib/chart-math.ts`, equivalentes a D3.js)
Para mantener el bundle ultraligero y preservar `package-lock.json` sin dependencias sin bloquear (compatible de inmediato con `npm ci` en Vercel), las visualizaciones utilizan un motor matemático propio ([`src/lib/chart-math.ts`](file:///home/antigravity/M01535NT/black_capital/src/lib/chart-math.ts)) con escalas lineales/banda, curvas cúbicas monótonas Fritsch-Carlson y arcos radiales — interfaz y precisión equivalentes a `d3-scale`/`d3-shape` con ~3 KB en total y posibilidad trivial de migrar a `d3-*` si en el futuro se requieren layouts complejos (force/geo):
1. **Gráficas financieras en `/herramientas` y `/inventario/[slug]`:**
   - **Hipoteca (`MortgageCalculator`):** curva interactiva de amortización anual (capital pagado, intereses acumulados y saldo restante, 5–25 años) con inspección por año.
   - **Rendimiento de renta (`RoiCalculator`):** desglose radial/dona (flujo neto vs. gastos anuales) + proyección acumulada a 10 años.
   - **Compra y remodelación (`FlippingSimulator`):** gráfica comparativa de compra, mejoras, costos de venta, salida y utilidad/déficit (`#0ECB81` / `#F6465D`).
   - **Impuestos ISAI (`IsaiCalculator`):** curva de sensibilidad por tasa (`1.5% – 4.5%`) con punto activo destacado.
2. **Mapa esquemático interactivo de corredores de Baja California en portada (`BajaCorridorsMap`):**
   - Visualización SVG escalada con trazo animado por GSAP sobre los 7 corredores principales (`Playas`, `Zona Río`, `Chapultepec`, `Otay Industrial`, `Tecate`, `Rosarito`, `Ensenada`), conectada a conteos públicos reales de Supabase (`getCorridorCounts()`, cero claims inventados).
   - Interactivo por ratón y teclado (`role="tablist"`), enlazando directo a `/inventario?zona=...`.

### 2.6 Escena 3D / WebGL arquitectónica (`ArchitecturalTerrainCanvas`)
- **Ubicación focal única:** banda arquitectónica de cierre (`ClosingCTA` / `CtaBanner`) para no competir con la fotografía del Hero ni penalizar el LCP inicial.
- **Implementación:** shaders GLSL en **WebGL nativo** (`ArchitecturalTerrainCanvas.tsx`) con malla topográfica procedural `42 × 22` en grafito neutro Polar (`#2B2B2B`) y crestas nodales `#F0B90B`, perspectiva 3D real, reacción suavizada al puntero y elevación ligada al progreso del scroll mediante GSAP `ScrollTrigger`. Evita ~150 KB de `three` manteniendo compatibilidad inmediata con `package-lock.json` (si en el futuro se requieren modelos `.glb`, puede sustituirse por `three` tras instalarlo).
- **Presupuesto estricto de rendimiento y resiliencia:**
  - Carga diferida (`next/dynamic` con `ssr: false`) e inicialización únicamente cuando entra cerca del viewport (`IntersectionObserver`, `rootMargin: "260px"`).
  - Pausa automática del bucle `requestAnimationFrame` cuando sale del viewport o la pestaña queda oculta (`document.visibilityState`).
  - `devicePixelRatio` limitado a `<= 1.5`; en `< 768px`, `prefers-reduced-motion: reduce` o ausencia/pérdida de contexto WebGL, renderiza automáticamente el fallback SVG topográfico estático (`data-terrain-fallback="svg"`).
  - Liberación completa de GPU (`deleteBuffer`, `deleteProgram`, `deleteShader`) al desmontar.

## 3. Reglas invariantes de verificación

1. `prefers-reduced-motion: reduce` mantiene el 100% del contenido visible, sin video autoplay, sin `.pin-spacer`, sin loops WebGL ni errores en consola.
2. Cero desbordamiento horizontal (`documentElement.scrollWidth - innerWidth <= 2`) en `320px`, `390px`, `1024px` y `1440px`.
3. Sin cambios a políticas RLS, esquema productivo ni escrituras a Supabase en pruebas (conservar entorno aislado documentado en `docs/testing/entorno-aislado.md`).
4. Validación obligatoria: `npm run check`, `npm run build` y suites Playwright actualizadas y nuevas (incluyendo pruebas de marquee, contadores, GSAP, D3 y Three.js).
