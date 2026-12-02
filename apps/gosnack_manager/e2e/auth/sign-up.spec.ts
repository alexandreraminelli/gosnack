import { expect, test, type Page } from "@playwright/test";

async function openSignUpForm(page: Page) {
  await page.goto("/auth/login");
  await page.getByRole("button", { name: "Adicionar Usuário" }).click();
  await expect(page.getByRole("heading", { name: "DEV MODE: Adicionar Usuário" })).toBeVisible();
}

test("exibe os campos e as opções do formulário de criação de conta", async ({ page }) => {
  await openSignUpForm(page);

  await expect(page.getByRole("textbox", { name: "Primeiro Nome" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Sobrenome" })).toBeVisible();
  await expect(page.getByRole("combobox")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "E-mail" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Senha" })).toBeVisible();

  await page.getByRole("combobox").click();
  await expect(page.getByRole("option", { name: "Aluno" })).toBeVisible();
});

test("impede o envio enquanto os campos obrigatórios estiverem vazios", async ({ page }) => {
  await openSignUpForm(page);
  await page.getByRole("button", { name: "Cadastrar" }).click();

  for (const name of ["Primeiro Nome", "Sobrenome", "E-mail", "Senha"]) {
    const field = page.getByRole("textbox", { name });
    expect(await field.evaluate((element) => element.matches(":invalid"))).toBe(true);
  }
  await expect(page).toHaveURL(/\/auth\/login$/);
});

test("valida os requisitos de senha antes de chamar o serviço de cadastro", async ({ page }) => {
  await openSignUpForm(page);

  await page.getByRole("textbox", { name: "Primeiro Nome" }).fill("Ana");
  await page.getByRole("textbox", { name: "Sobrenome" }).fill("Silva");
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Aluno" }).click();
  await page.getByRole("textbox", { name: "E-mail" }).fill("ana@example.com");
  await page.getByRole("textbox", { name: "Senha" }).fill("weak");
  await page.getByRole("button", { name: "Cadastrar" }).click();

  await expect(page.getByText("A senha deve ter pelo menos 8 caracteres.")).toBeVisible();
  await expect(page).toHaveURL(/\/auth\/login$/);
});
