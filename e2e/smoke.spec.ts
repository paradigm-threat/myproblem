import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/how-it-works",
  "/networkers",
  "/knowledge",
  "/t/garage-ring-power",
  "/privacy",
] as const;

async function assertNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
    };
  });
  expect(
    overflow.scrollWidth,
    `horizontal overflow: scrollWidth=${overflow.scrollWidth} clientWidth=${overflow.clientWidth}`,
  ).toBeLessThanOrEqual(overflow.clientWidth + 1);
}

test.describe("responsive smoke", () => {
  for (const path of ROUTES) {
    test(`${path} loads without horizontal overflow`, async ({ page }) => {
      const res = await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(res?.ok() || res?.status() === 304).toBeTruthy();
      await expect(page.locator("body")).toBeVisible();
      await assertNoHorizontalOverflow(page);
    });
  }

  test("homepage shows Ask for help and room privacy notice", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("heading", { name: "Help belongs to everyone." }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Ask for help" }).first()).toBeVisible();

    const draft = page.locator('[data-role="draft"]');
    const privacy = page.locator('[data-role="compose-privacy"]');
    const extStub = page.getByText(/Extension detected/i);
    // Extension stub may replace the in-page room; both paths are valid.
    await expect
      .poll(async () => {
        if ((await draft.count()) > 0) return "room";
        if ((await extStub.count()) > 0) return "extension";
        return "pending";
      })
      .not.toBe("pending");
    if ((await draft.count()) > 0) {
      await expect(draft.first()).toHaveAttribute(
        "placeholder",
        /What do you need help with/,
      );
      await expect(privacy.first()).toContainText(/public conversation/i);
    } else {
      await expect(extStub.first()).toBeVisible();
    }
  });

  test("garage ticket shows human approach labels", async ({ page }) => {
    await page.goto("/t/garage-ring-power", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("heading", { name: /Garage lights/i }),
    ).toBeVisible();
    await expect(page.getByText("Hire an electrician").first()).toBeVisible();
    await expect(
      page.getByText("DIY options and safety considerations").first(),
    ).toBeVisible();
  });

  test("knowledge hub lists curated articles", async ({ page }) => {
    await page.goto("/knowledge", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Knowledge" })).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: /garage outlet lose power/i,
      }),
    ).toBeVisible();
  });
});
