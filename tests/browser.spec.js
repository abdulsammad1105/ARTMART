import { test, expect } from "@playwright/test";
import sharp from "sharp";
test.beforeEach(() => {
  if (process.env.LIVE === "true" || process.env.ALLOW_TEST_DATA !== "yes")
    throw Error("Use test data only");
});
test("responsive navigation and gallery", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("header")).toHaveCSS("position", "sticky");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    if (width === 390 || width === 1440)
      await page.screenshot({ path: "docs/home-" + width + ".png" });
    if (width <= 1024) {
      await page.getByRole("button", { name: "Menu", exact: true }).click();
      await expect(page.locator("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.locator("dialog")).toBeHidden();
    }
  }
  expect(errors).toEqual([]);
});
test("mandatory receipt, removal and guest checkout", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("heading", { name: "Ribbon Tulips", exact: true }).click();
  await page.getByRole("button", { name: "Buy now" }).click();
  for (const [k, v] of Object.entries({
    name: "Demo",
    phone: "03000000000",
    email: "example@example.invalid",
    province: "Punjab",
    city: "Lahore",
    address: "Test",
    postal: "54000",
  }))
    await page.locator('main [name="' + k + '"]').fill(v);
  await page.getByText("Reserve & review total").click();
  const button = page.getByRole("button", { name: "Confirm Order" });
  await expect(button).toBeDisabled();
  await page.locator("select[name=method]").selectOption("JazzCash");
  await page.locator("input[name=reference]").fill("DEMO" + Date.now());
  await page.locator("[type=checkbox]").check();
  await expect(button).toBeDisabled();
  const receipt = {
    name: "demo.png",
    mimeType: "image/png",
    buffer: await sharp({
      create: { width: 15, height: 15, channels: 3, background: "#a6233a" },
    })
      .png()
      .toBuffer(),
  };
  await page.locator("[type=file]").setInputFiles(receipt);
  await expect(button).toBeEnabled();
  await page.getByText("Remove", { exact: true }).click();
  await expect(button).toBeDisabled();
  await page.locator("[type=file]").setInputFiles(receipt);
  await expect(button).toBeEnabled();
  await button.click();
  await expect(
    page.getByText("Payment under review", { exact: true }).first(),
  ).toBeVisible();
});
test("register, refresh, logout, login", async ({ page }) => {
  await page.goto("/register");
  const email = "buyer" + Date.now() + "@example.invalid";
  for (const [k, v] of Object.entries({
    name: "Buyer",
    email,
    phone: "1234",
    password: "test-only-example",
    confirm: "test-only-example",
  }))
    await page.locator('main [name="' + k + '"]').fill(v);
  await page.locator("main [name=terms]").check();
  await page.getByRole("button", { name: "Register", exact: true }).click();
  await expect(page.getByRole("heading", {name:"Hello, Buyer"})).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", {name:"Hello, Buyer"})).toBeVisible();
  await page.getByRole("button", { name: "Log out", exact: true }).click();
  await page.waitForURL("**/");
  await page.goto("/login");
  await page.locator("main [name=email]").fill(email);
  await page.locator("main [name=password]").fill("test-only-example");
  await page.getByRole("button", { name: "Login", exact: true }).click();
  await expect(page.getByRole("heading", {name:"Hello, Buyer"})).toBeVisible();
});
test('admin access, product listing and settings',async({page})=>{
 const {PrismaClient}=await import('@prisma/client')
 const db=new PrismaClient()
 const email='testadmin'+Date.now()+'@example.invalid'
 const password=crypto.randomUUID()
 const argon=await import('argon2')
 await db.user.create({data:{email,hash:await argon.hash(password),name:'Test',phone:'0',admin:true}})
 await db.$disconnect()
 await page.goto('/admin/login')
 await page.locator('main [name=email]').fill(email)
 await page.locator('main [name=password]').fill(password)
 await page.getByRole('button',{name:'Admin login'}).click()
 await expect(page.getByRole('heading',{name:'Overview'})).toBeVisible()
 await page.getByRole('button',{name:'Products',exact:true}).click()
 await expect(page.getByText('Ribbon Tulips',{exact:true}).first()).toBeVisible()
 await page.getByRole('button',{name:'Add product'}).click()
 await expect(page.locator('dialog [name=description]')).toBeVisible()
 await page.keyboard.press('Escape')
 await page.getByRole('button',{name:'Settings',exact:true}).click()
 await page.getByRole('button',{name:'+ Add account'}).click()
 await expect(page.locator('input[name=accounts0number]')).toBeVisible()
})
