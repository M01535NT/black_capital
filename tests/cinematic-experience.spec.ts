import { expect, test } from "@playwright/test";

test("home avoids GSAP scroll pinning and navigates from categories to filtered inventory", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator("#main-content [data-segment-stage]")).toHaveCount(0);

  const categories = page.locator("#categorias");
  await categories.scrollIntoViewIfNeeded();
  await categories.getByRole("link", { name: "Ver Comercial", exact: true }).click();
  await expect(page).toHaveURL(/\/inventario\?uso=Comercial$/);
  await expect(page.locator("#catalogo")).toBeVisible();
});

test("large photographic planes move with scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const plane = page.locator('#main-content [data-section="cinematic-hero"] [data-image-plane]');
  await expect.poll(() => plane.evaluate((el) => getComputedStyle(el).transform)).not.toBe("none");
  const before = await plane.evaluate((el) => getComputedStyle(el).transform);
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => plane.evaluate((el) => getComputedStyle(el).transform)).not.toBe(before);
});

test("reduced motion keeps hero readable without pinning or errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(
    page.locator('#main-content [data-section="cinematic-hero"] [data-image-plane]'),
  ).toHaveCSS("transform", "none");
  expect(errors).toEqual([]);
});

for (const width of [320, 390]) {
  test(`home fits ${width}px without overflow and keeps hero links usable`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.locator('#main-content [data-section="cinematic-hero"] [data-image-plane]'),
    ).not.toHaveCSS("transform", "none");
    await expect(
      page.locator('#main-content [data-section="cinematic-hero"]').getByRole("link", {
        name: "Solicitar valoración",
      }),
    ).toBeVisible();
    await page.locator('[data-section="home-methodology"]').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(2);
    for (const heading of await page.locator('[data-section="home-methodology"] h3').all()) {
      expect(await heading.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(2);
    }
  });
}
