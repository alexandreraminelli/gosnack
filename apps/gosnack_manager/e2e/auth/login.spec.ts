import { test, expect } from "@playwright/test";

test("exibe o formulário de login", async ({ page }) => {
  await page.goto("/auth/login");

  await expect(page.getByRole("heading", { name: "Bem-vindo de volta" })).toBeVisible();
  await expect(page.getByLabel("E-mail")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Senha" })).toBeVisible();
});

test("marca os campos obrigatórios quando enviados vazios", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByRole("button", { name: "Entrar" }).click();

  const email = page.getByRole("textbox", { name: "E-mail" });
  const password = page.getByRole("textbox", { name: "Senha" });
  expect(await email.evaluate((element) => element.matches(":invalid"))).toBe(true);
  expect(await password.evaluate((element) => element.matches(":invalid"))).toBe(true);
});

test("rejeita um e-mail em formato inválido antes do envio", async ({ page }) => {
  await page.goto("/auth/login");
  const email = page.getByRole("textbox", { name: "E-mail" });
  await email.fill("nao-e-um-email");
  await page.getByRole("textbox", { name: "Senha" }).fill("senha-de-teste");
  await page.getByRole("button", { name: "Entrar" }).click();

  expect(await email.evaluate((element) => element.matches(":invalid"))).toBe(true);
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test("permite mostrar e ocultar a senha", async ({ page }) => {
  await page.goto("/auth/login");
  const password = page.getByRole("textbox", { name: "Senha" });

  await expect(password).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Mostrar senha" }).click();
  await expect(password).toHaveAttribute("type", "text");

  await page.getByRole("button", { name: "Ocultar senha" }).click();
  await expect(password).toHaveAttribute("type", "password");
});

test("abre a página de recuperação de senha", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByRole("button", { name: "Esqueceu a senha?" }).click();

  await expect(page).toHaveURL(/\/auth\/recuperar-senha$/);
  await expect(page.getByRole("heading", { name: "Recupere sua Senha" })).toBeVisible();
});
