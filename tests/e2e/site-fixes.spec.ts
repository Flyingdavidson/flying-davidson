import { expect, test } from "@playwright/test";

const stats = ["5,107", "30+", "6×"];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("homepage counters are correct in the initial HTML", async ({ page }) => {
    await page.goto("/");
    for (const [index, value] of stats.entries()) {
      await expect(page.locator('#patrick p > [aria-hidden="true"]').nth(index)).toHaveText(value);
    }
  });
});

test("counters animate once while accessible values remain final", async ({ page }) => {
  await page.goto("/");
  const counter = page.locator('#patrick p > [aria-hidden="true"]').first();
  await expect(counter).toHaveText(stats[0]);
  // Observe the real rendered text across frames, including the start and finish.
  await counter.evaluate((element) => {
    const values = new Set<string>();
    const observer = new MutationObserver(() => values.add(element.textContent ?? ""));
    observer.observe(element, { childList: true, characterData: true, subtree: true });
    Object.assign(window, { counterValues: values, counterObserver: observer });
  });
  await counter.scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => Reflect.get(window, "counterValues").size)).toBeGreaterThan(1);
  await expect(counter).toHaveText(stats[0]);
  await expect(page.locator("#patrick .sr-only").first()).toHaveText(stats[0]);
  const values = await page.evaluate(() => {
    Reflect.get(window, "counterObserver").disconnect();
    return Array.from(Reflect.get(window, "counterValues"));
  });
  await page.locator("section#top").scrollIntoViewIfNeeded();
  await counter.scrollIntoViewIfNeeded();
  await expect(counter).toHaveText(stats[0]);
  expect(values.length).toBeGreaterThan(1);
});

test("reduced motion keeps final counter values", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const counters = page.locator('#patrick p > [aria-hidden="true"]');
  await counters.first().scrollIntoViewIfNeeded();
  await expect(counters).toHaveText(stats);
});

test("biography uses the confirmed age and verified 2026 title", async ({ page }) => {
  await page.goto("/media/biography");
  await expect(page.getByText("Age 11", { exact: true })).toBeVisible();
  await expect(page.getByText(/Patrick began competing in aerobatics at just eleven/)).toBeVisible();
  const finale = page.locator("article").filter({ has: page.getByText("2026", { exact: true }) });
  await expect(finale).toContainText("99 points");
  await expect(finale).toContainText("Races 3 and 4");
  await expect(page.getByText("2025 + 2026", { exact: true })).toBeVisible();
  await page.goto("/");
  await expect(page.getByText(/At just 11 years old Patrick/)).toBeVisible();
});

test("media-kit Instagram label matches the verified account", async ({ page }) => {
  await page.goto("/media/media-kit");
  const instagram = page.getByRole("link").filter({ has: page.getByRole("heading", { name: "@flying_davidson", exact: true }) });
  await expect(instagram).toHaveAttribute("href", "https://www.instagram.com/flying_davidson");
  await expect(instagram).toBeVisible();
  expect(await instagram.getByRole("heading").evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
});

test("gallery traps keyboard focus, isolates the background and restores its opener", async ({ page }) => {
  await page.goto("/hangar/edge-540");
  const opener = page.getByRole("button", { name: "Open Edge 540 V3 image 3", exact: true });
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Edge 540 V3 photo gallery" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleDescription(/Use arrow keys to navigate.*Press Escape to close/);
  expect(await dialog.evaluate((element) => element.matches(":modal"))).toBe(true);
  const buttons = dialog.getByRole("button");
  await expect(buttons.first()).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(buttons.last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(buttons.first()).toBeFocused();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", /image 4 of/);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", /image 3 of/);
  await opener.evaluate((element) => element.focus());
  expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  // A physical click over an underlying gallery button is intercepted by the modal.
  const box = await opener.boundingBox();
  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", /image 3 of/);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");

  // Also cover pointer/touch opening, both close controls and repeated openings.
  for (const index of [0, 1]) {
    await opener.click();
    await expect(buttons.first()).toBeFocused();
    await buttons.filter({ hasText: index === 0 ? "Back" : "×" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
  }
});

test("affected pages fit iPhone and desktop viewports", async ({ page }, testInfo) => {
  for (const route of ["/", "/media/biography", "/media/media-kit", "/hangar/edge-540"]) {
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const name = route.replaceAll("/", "-") || "home";
    if (route === "/") await page.locator("#patrick").scrollIntoViewIfNeeded();
    if (route === "/media/media-kit") await page.getByRole("heading", { name: "Follow the Story" }).scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`) });
  }
  await page.getByRole("button", { name: "Open Edge 540 V3 image 1", exact: true }).click();
  const dialog = page.getByRole("dialog");
  const bounds = await dialog.boundingBox();
  expect(bounds!.x).toBe(0);
  expect(bounds!.y).toBe(0);
  const viewport = page.viewportSize()!;
  expect(Math.abs(bounds!.width - viewport.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(bounds!.height - viewport.height)).toBeLessThanOrEqual(1);
  for (const button of await dialog.getByRole("button").all()) {
    const box = await button.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(testInfo.project.name === "iphone-webkit" ? 44 : 42);
  }
  await page.screenshot({ path: testInfo.outputPath("gallery.png") });
});
