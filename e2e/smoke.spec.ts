import { expect, type Page, test } from "@playwright/test";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

for (const locale of ["en", "sv"]) {
  test(`home renders in ${locale} without errors`, async ({ page }) => {
    const errors = collectErrors(page);
    const res = await page.goto(`/${locale}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("language switcher changes the page language", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "sv", exact: true }).first().click();
  await expect(page).toHaveURL(/\/sv$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "sv");
});

test("a project link opens its case page", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/en");
  const link = page.locator('a[href^="/en/work/"]').first();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});

test("an unknown project is a real 404", async ({ request }) => {
  const res = await request.get("/en/work/no-such-project");
  expect(res.status()).toBe(404);
});
