import { expect, test } from "@playwright/test";

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});

test("home methodology (#nosotros) is immediately readable on scroll without hidden opacity locks", async ({
  page,
}) => {
  await page.goto("/");

  const section = page.locator("[data-section='home-methodology']");
  const heading = section.locator("h2");
  await section.scrollIntoViewIfNeeded();

  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(section.locator("[data-method-counter]").first()).toHaveCSS("opacity", "1");
  expect(await section.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});
