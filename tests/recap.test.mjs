import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright-core";

const url = process.env.BASE_URL ?? "http://localhost:3000";

for (const viewport of [
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
]) {
  test(`correct a finding and share only the revised plan (${viewport.width}px)`, async (t) => {
    const browser = await chromium.launch({ channel: "chrome" });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // Exercise the copy path without modifying the developer's clipboard.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text) => {
            window.copiedStory = text;
          },
        },
      });
    });
    await page.goto(url, { waitUntil: "networkidle" });
    const button = (name) => page.getByRole("button", { name, exact: true });
    await page.keyboard.press("ArrowDown");
    await page.locator('[aria-current="step"][aria-label="Work"]').waitFor();
    await button("Turning point").click();
    await button("It was the late handoffs").click();
    await button("Next year").click();
    const plan = "Move release handoffs before 6 pm.";
    await page.getByRole("heading", { name: plan }).waitFor();
    await button("Share story").click();
    assert.equal(await button("Copy story").isDisabled(), true);
    await page.getByRole("checkbox", { name: /My goal for 2027/ }).check();
    await button("Copy story").click();
    await page.getByRole("status").filter({ hasText: "Copied" }).waitFor();
    assert.equal(
      await page.evaluate(() => window.copiedStory),
      `My goal for 2027: ${plan}`,
    );
    await page.keyboard.press("Escape");
    await button("Share story").click();
    assert.equal(await button("Copy story").isDisabled(), true);
    await page.keyboard.press("Escape");
    await button("Turning point").click();
    await button("Undo correction").click();
    assert.equal(await page.getByRole("heading", { name: plan }).count(), 0);
    assert.deepEqual(errors, []);
  });
}
