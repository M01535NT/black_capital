import { expect, test } from "@playwright/test";

test.describe("Motion, Marquee, Interactive Charts and 3D Terrain", () => {
  test("mandatory hero and client voices marquees render cleanly with accessible clones", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const heroMarquee = page.locator("[data-hero-marquee]");
    await expect(heroMarquee).toBeVisible();
    await expect(heroMarquee.locator("[data-marquee-clone='true']").first()).toHaveAttribute(
      "aria-hidden",
      "true",
    );

    const voicesRegion = page
      .locator("#nosotros")
      .getByRole("region", { name: "Voces de clientes Black Capital" });
    await voicesRegion.scrollIntoViewIfNeeded();
    await expect(voicesRegion.locator("blockquote")).toHaveCount(3);
    await expect(voicesRegion.locator("[data-marquee-clone='true']")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  test("reduced motion disables marquee CSS animation and uses static SVG terrain fallback", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const heroTrack = page.locator("[data-hero-marquee] [data-marquee-track]").first();
    await expect(heroTrack).toHaveCSS("animation-name", "none");

    const closing = page.getByRole("region", { name: "Contacto directo" });
    await closing.scrollIntoViewIfNeeded();
    await expect(closing.locator("[data-terrain-fallback='svg']")).toBeVisible();
    await expect(closing.locator("[data-webgl-terrain='active']")).toHaveCount(0);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("GSAP ScrollTrigger parallax animates category cards and rails without pinning", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const categories = page.locator("#categorias");
    await categories.scrollIntoViewIfNeeded();
    const firstPlane = categories.locator("[data-image-plane]").first();
    await expect.poll(() => firstPlane.evaluate((el) => getComputedStyle(el).transform)).not.toBe("none");

    const rail = page.locator("#nosotros [data-scroll-rail='horizontal']");
    await expect(rail).toBeVisible();
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
  });

  test("corridors map switches selection via keyboard tabs and links to filtered inventory", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const section = page.locator("#corredores");
    await section.scrollIntoViewIfNeeded();
    await section.getByRole("tab", { name: "Otay Industrial" }).click();
    await expect(section.getByRole("heading", { name: "Otay Industrial" })).toBeVisible();
    await expect(section.getByRole("link", { name: /Explorar Otay Industrial/i })).toHaveAttribute(
      "href",
      "/inventario?zona=Otay",
    );
  });

  test("financial calculators render reactive SVG charts and Footer links to /herramientas", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Herramientas" }),
    ).toHaveAttribute("href", "/herramientas");

    await page.goto("/herramientas?calculadora=hipoteca", { waitUntil: "domcontentloaded" });
    const mortgageChart = page.locator("[data-d3-chart='mortgage-amortization'] svg path").nth(3);
    const initialPath = await mortgageChart.getAttribute("d");
    await page.getByLabel("Precio del inmueble").fill("3200000");
    await expect.poll(() => mortgageChart.getAttribute("d")).not.toBe(initialPath);

    await page.goto("/herramientas?calculadora=roi", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-d3-chart='roi-projection'] svg")).toHaveCount(2);

    await page.goto("/herramientas?calculadora=flipping", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-d3-chart='flipping-waterfall'] svg rect")).toHaveCount(5);

    await page.goto("/herramientas?calculadora=isai", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-d3-chart='isai-sensitivity'] svg path")).toHaveCount(2);
  });

  test("mobile viewports render marquees and SVG terrain fallback with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-hero-marquee]")).toBeVisible();
    await expect(page.locator("[data-terrain-fallback='svg']")).toBeAttached();
    await expect(page.locator("[data-webgl-terrain='active']")).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    ).toBeLessThanOrEqual(2);
  });
});
