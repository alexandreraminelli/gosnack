import { expect, test } from "@playwright/test";

test("redireciona visitantes sem sessão das páginas privadas para o login", async ({ page }) => {
  for (const path of ["/dashboard", "/unidades", "/unidades/adicionar"]) {
    await page.goto(path);

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole("heading", { name: "Bem-vindo de volta" })).toBeVisible();
  }
});
