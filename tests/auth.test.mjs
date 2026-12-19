import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright-core";

const origin = new URL(process.env.BASE_URL ?? "http://localhost:3000").origin;

test("signed-out dashboard requests and cancelled sign-ins return to login", async () => {
  for (const [path, destination] of [
    ["/dashboard", "/login"],
    ["/auth/callback?error=access_denied", "/login?error=cancelled"],
  ]) {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 307);
    assert.equal(
      new URL(response.headers.get("location"), origin).href,
      origin + destination,
    );
  }
});

test("disabled Google stays on login; retry after enabling uses PKCE and the app origin", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${origin}/login`, { waitUntil: "networkidle" });
  if (
    await page.getByText("Sign-in needs Supabase configuration.").isVisible()
  ) {
    t.skip("Supabase is not configured");
    return;
  }
  // Stop before reaching the provider. This test never signs into a real account.
  const authorize = "**/auth/v1/authorize?**";
  await page.route(authorize, (route) =>
    route.fulfill({ status: 200, body: "OK" }),
  );
  let enabled = false;
  await page.route("**/auth/v1/settings", (route) =>
    route.fulfill({ json: { external: { google: enabled } } }),
  );
  const button = page.getByRole("button", { name: "Continue with Google" });
  await button.click();
  await page
    .getByText(/Google sign-in is unavailable/)
    .waitFor({ timeout: 5000 });
  assert.equal(page.url(), `${origin}/login`);
  assert.equal(
    await page
      .getByRole("link", { name: "Explore the sample recap" })
      .getAttribute("href"),
    "/",
  );
  enabled = true;
  const request = page.waitForRequest(authorize, { timeout: 8000 });
  await button.click();
  const { searchParams } = new URL((await request).url());
  assert.equal(searchParams.get("provider"), "google");
  assert.equal(searchParams.get("redirect_to"), `${origin}/auth/callback`);
  assert.ok(searchParams.has("code_challenge"));
  assert.equal(
    searchParams.get("code_challenge_method")?.toLowerCase(),
    "s256",
  );
});
