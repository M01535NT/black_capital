import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });

test("home manifesto and its four indicators fit mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const section = page.locator("[data-section='home-methodology']");
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading", { level: 2 })).toHaveAccessibleName(
    /Precio correcto, carpeta en orden y seguimiento real hasta la firma/,
  );
  const counters = section.locator("[data-method-counter]");
  await expect(counters).toHaveCount(4);
  const positions = await counters.evaluateAll((nodes) =>
    nodes.map((node) => ({
      x: node.getBoundingClientRect().left,
      y: node.getBoundingClientRect().top,
    })),
  );
  expect(Math.abs(positions[1].y - positions[0].y)).toBeLessThan(2);
  expect(positions[1].x).toBeGreaterThan(positions[0].x);
  expect(positions[3].x).toBeGreaterThan(positions[2].x);
  expect(positions[2].y).toBeGreaterThan(positions[0].y);
  expect(await section.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await expect(section.getByRole("link", { name: /Atención directa/i })).toHaveAttribute(
    "href",
    "/contacto#equipo",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(2);
});

test("counters expose the real sector count cleanly on mobile", async ({ page }) => {
  await page.goto("/");
  const sector = page.locator("[data-section='home-methodology'] [data-method-counter]").nth(1);
  await expect(sector).toHaveAttribute("data-value", "3");
  await expect(sector.locator(".sr-only")).toHaveText("3 Sectores");
});
