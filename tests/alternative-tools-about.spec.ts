import { expect, test } from "@playwright/test";

test.describe("Alternativa Black: herramientas y nosotros", () => {
  test("selector opens real calculators, updates links and retains entered amounts", async ({ page }) => {
    await page.goto("/herramientas?calculadora=roi");
    const navigation = page.getByRole("navigation", { name: "Elegir calculadora" });
    await expect(navigation.getByRole("link", { name: "Rendimiento de renta" })).toHaveAttribute("aria-current", "page");
    await page.getByLabel("Renta mensual").fill("20000");
    await expect(page.locator("#roi")).toContainText("12.5%");
    await navigation.getByRole("link", { name: "Compra y remodelación" }).click();
    await expect(page).toHaveURL(/calculadora=flipping/);
    await expect(page.locator("#flipping")).toBeVisible();
    await expect(page.locator("#roi")).toBeHidden();
    await expect(page.getByRole("link", { name: "Pedir orientación" })).toHaveAttribute("href", /calculadora=flipping/);
    await navigation.getByRole("link", { name: "Rendimiento de renta" }).click();
    await expect(page).toHaveURL(/calculadora=roi/);
    await expect(page.locator("#roi")).toBeVisible();
    await expect(page.getByLabel("Renta mensual")).toHaveValue("20000");
    await page.goBack();
    await expect(page.locator("#flipping")).toBeVisible();
  });

  test("mortgage inputs change the estimate and taxes use the entered rate", async ({ page }) => {
    await page.goto("/herramientas?calculadora=hipoteca");
    const result = page.locator("#hipoteca [aria-live]");
    const initial = await result.innerText();
    await page.getByLabel("Precio del inmueble").fill("2500000");
    await expect(result).not.toHaveText(initial);
    await page.getByRole("navigation", { name: "Elegir calculadora" }).getByRole("link", { name: "Impuestos" }).click();
    await page.getByLabel("Valor de compra").fill("2000000");
    await page.getByLabel("Tasa aplicable").fill("3");
    await expect(page.locator("#isai [aria-live]")).toContainText("$60,000");
  });

  for (const calculator of ["roi", "flipping", "isai"]) {
    test(`legacy #${calculator} links open the matching calculator on mobile`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/herramientas#${calculator}`);
      await expect(page.locator(`#${calculator}`)).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Elegir calculadora" }).locator('[aria-current="page"]')).toHaveAttribute("href", `?calculadora=${calculator}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  }

  for (const route of ["/nosotros", "/nosotros/historia", "/nosotros/valores"]) {
    test(`legacy ${route} redirects into Home #nosotros`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/\/#nosotros$/);
      const section = page.locator("#nosotros");
      await expect(section).toBeVisible();
      await expect(section.getByRole("heading", { name: "Personas, antes que propiedades." })).toBeVisible();
      await expect(section).toContainText("Moisés Núñez");
      await expect(section).toContainText("Omar Medina Yañez");
    });
  }

  test("legacy /nosotros/equipo redirects into Contacto #equipo", async ({ page }) => {
    await page.goto("/nosotros/equipo");
    await expect(page).toHaveURL(/\/contacto#equipo$/);
    const equipo = page.locator("#equipo");
    await expect(equipo).toBeVisible();
    await expect(equipo.getByRole("heading", { name: "Moisés Núñez" })).toBeVisible();
    await expect(equipo.getByRole("heading", { name: "Omar Medina Yañez" })).toBeVisible();
  });
});
