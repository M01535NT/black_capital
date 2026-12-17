import { expect, test } from "@playwright/test";

test("home hero links directly to segmented inventory and owner valuation", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("[data-section='cinematic-hero']");
  await expect(hero.getByRole("link", { name: "Solicitar valoración", exact: true })).toHaveAttribute(
    "href",
    "/propietarios?service=opinion-de-valor#solicitud",
  );
  await expect(hero.getByRole("link", { name: "Explorar inventario", exact: true })).toHaveAttribute(
    "href",
    "/inventario",
  );

  const segmentNav = hero.getByRole("navigation", { name: "Tipos de propiedad" });
  await expect(segmentNav.getByRole("link", { name: "Residencial" })).toHaveAttribute(
    "href",
    "/inventario?uso=Residencial",
  );
  await expect(segmentNav.getByRole("link", { name: "Industrial" })).toHaveAttribute(
    "href",
    "/inventario?uso=Industrial",
  );
  await segmentNav.getByRole("link", { name: "Comercial" }).click();
  await expect(page).toHaveURL(/\/inventario\?uso=Comercial$/);
  await expect(page.locator("#catalogo")).toBeVisible();
});

test("home leads with photography and keeps one category section and four live indicators", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toHaveAttribute(
    "aria-label",
    "Tu propiedad, vendida como debe ser.",
  );
  const hero = page.locator("[data-section='cinematic-hero']");
  await expect(hero.locator("img")).toBeVisible();
  await expect(hero.getByRole("search")).toHaveCount(0);

  const sequence = await page
    .locator("#main-content section")
    .evaluateAll((nodes) => nodes.map((node) => node.id || node.getAttribute("data-section")));
  expect(sequence.indexOf("seleccion")).toBeLessThan(sequence.indexOf("categorias"));
  expect(sequence.indexOf("categorias")).toBeLessThan(sequence.indexOf("nosotros"));

  await expect(page.locator("[data-section='home-categories'] article")).toHaveCount(3);
  await expect(page.locator("[data-section='home-methodology'] [data-method-counter]")).toHaveCount(4);
  const voicesRegion = page
    .locator("#nosotros")
    .getByRole("region", { name: "Voces de clientes Black Capital" });
  await expect(voicesRegion.locator("blockquote")).toHaveCount(3);
  await expect(voicesRegion.locator("[data-marquee-clone='true']")).toHaveAttribute("aria-hidden", "true");
});

test("featured properties scroll with accessible controls on mobile without page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const rail = page.getByRole("region", { name: "Propiedades destacadas" });
  await rail.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Siguientes propiedades" }).click();
  await expect.poll(() => rail.evaluate((node) => node.scrollLeft)).toBeGreaterThan(50);
  await page.getByRole("button", { name: "Propiedades anteriores" }).click();
  await expect.poll(() => rail.evaluate((node) => node.scrollLeft)).toBeLessThan(10);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(2);
});

test("hero words fit their column without clipping at narrow widths", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 1024]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const bounds = await heading.boundingBox();
    for (const word of await heading.locator("span").all()) {
      expect(await word.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      const wordBounds = await word.boundingBox();
      expect(wordBounds!.x + wordBounds!.width).toBeLessThanOrEqual(bounds!.x + bounds!.width + 1);
    }
  }
});

test("home counters fit narrow screens without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const counters = page.getByRole("region", { name: "Indicadores comerciales Black Capital" });
  await expect(counters).toBeVisible();
  const metrics = await counters.evaluate((node) => ({
    width: node.clientWidth,
    contentWidth: node.scrollWidth,
  }));
  expect(metrics.contentWidth).toBeLessThanOrEqual(metrics.width + 2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(2);
});
