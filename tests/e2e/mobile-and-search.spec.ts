import { expect, test } from "@playwright/test";

test("the Pylon Challenge controls clear the navigation and a race can start", async ({ page }) => {
  await page.goto("/arcade/pylon-challenge");
  const heading = page.getByRole("heading", { name: "Pylon Challenge" });
  const back = page.getByRole("button", { name: "All Games" });
  const headerBottom = await page.locator("header").evaluate(el => el.getBoundingClientRect().bottom);
  for (const element of [heading, back, page.getByText("Team 77 Arcade", { exact: true })]) {
    expect(await element.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThan(headerBottom);
  }
  const start = page.getByRole("button", { name: "Start Race" });
  await start.click();
  await expect(start).toBeHidden();
  await back.click();
  await expect(page).toHaveURL(/\/arcade$/);
});

test("the homepage loads only the hero for the current viewport, eagerly", async ({ page }) => {
  const heroRequests: string[] = [];
  page.on("request", request => {
    const image = new URL(request.url()).searchParams.get("url");
    if (image?.startsWith("/images/hero/hero-")) heroRequests.push(image);
  });
  await page.goto("/");
  const hero = page.locator("section#top picture img");
  const expected = await page.evaluate(() => matchMedia("(min-width: 48rem)").matches)
    ? "/images/hero/hero-main.webp"
    : "/images/hero/hero-mobile.jpg";
  await hero.evaluate(async el => { await (el as HTMLImageElement).decode(); });
  await expect(hero).toHaveAttribute("loading", "eager");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  expect(heroRequests).toEqual([expected]);
});

test("the L-39 page publishes its aircraft-specific search result", async ({ page }) => {
  await page.goto("/hangar/l39");
  await expect(page).toHaveTitle("Aero L-39 Albatros Jet Trainer | Patrick Davidson");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /flight videos.*photo gallery.*Ivchenko AI-25TL/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.flyingdavidson.com/hangar/l39");
});
