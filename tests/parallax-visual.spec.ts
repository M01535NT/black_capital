import { expect, test } from "@playwright/test";

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});

test("home methodology (#nosotros) reveals cleanly with BlurFade and NumberTicker on scroll", async ({
  page,
}) => {
  await page.goto("/");

  const section = page.locator("[data-section='home-methodology']");
  const heading = section.locator("h2");
  await section.scrollIntoViewIfNeeded();

  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("opacity", "1");
  const sector = section.locator("[data-method-counter]").nth(1);
  await expect(sector).toHaveAttribute("data-value", "3");
  await expect(sector).toContainText("3");
  expect(await section.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(2);
});
