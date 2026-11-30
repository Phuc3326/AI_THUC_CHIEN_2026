import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "e2e/screenshots/20261130-run1");

test.beforeAll(() => {
  fs.mkdirSync(path.join(SCREENSHOT_DIR, "desktop-happy-path"), { recursive: true });
  fs.mkdirSync(path.join(SCREENSHOT_DIR, "api-resilience"), { recursive: true });
  fs.mkdirSync(path.join(SCREENSHOT_DIR, "mobile-responsive"), { recursive: true });
});

test.describe("Team Showcase Website E2E (AC1-AC5)", () => {
  test("AC1-AC3: Desktop happy path — Hero CTA, 4-role grid, role filters & detail modal", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    // AC1: Hero / About overview loaded from Backend API
    const heroHeading = page.getByRole("heading", { name: "QuadCore Studio" });
    await expect(heroHeading).toBeVisible();
    await expect(
      page.getByText(/Từ bài toán nghiệp vụ đến sản phẩm thực chiến/i)
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-happy-path/01-hero-landing.png"),
    });

    // Click primary CTA
    await page.getByRole("button", { name: /Khám phá đội ngũ/i }).click();

    // AC2: 4 member cards (PM, BA, FE, BE) visible
    for (const role of ["PM", "BA", "FE", "BE"] as const) {
      await expect(page.getByTestId(`member-card-${role}`)).toBeVisible();
    }

    await page.locator("#team-members").scrollIntoViewIfNeeded();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-happy-path/02-members-grid-all.png"),
    });

    // AC3: Filter by FE role
    const feBtn = page.getByRole("button", { name: "FE", exact: true });
    await feBtn.click();
    await expect(feBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("member-card-FE")).toBeVisible();
    await expect(page.getByTestId("member-card-PM")).toBeHidden();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-happy-path/03-role-filter-fe.png"),
    });

    // Reset filter to All
    const allBtn = page.getByRole("button", { name: "All", exact: true });
    await allBtn.click();
    await expect(allBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("member-card-BE")).toBeVisible();

    // Open BE member detail modal
    await page
      .getByTestId("member-card-BE")
      .getByRole("button", { name: /Xem chi tiết/i })
      .click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Huỳnh Hữu Phúc")).toBeVisible();
    await expect(dialog.getByText("Kinh nghiệm nổi bật")).toBeVisible();
    await expect(dialog.getByText("Unified Catalog API")).toBeVisible();
    await expect(dialog.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "rel",
      "noopener noreferrer"
    );

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "desktop-happy-path/04-member-detail-modal.png"),
    });

    // Close modal via Esc
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("AC4: API error fallback & Retry button recovery", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    let shouldFail = true;
    await page.route("**/api/v1/members*", async (route) => {
      if (shouldFail) {
        await route.fulfill({
          status: 500,
          contentType: "application/json",
          body: JSON.stringify({
            error: { code: "INTERNAL_ERROR", message: "Simulated API 500 failure" },
          }),
        });
        return;
      }
      await route.continue();
    });

    await page.goto("/", { waitUntil: "networkidle" });

    const errorBanner = page.getByTestId("members-error");
    await expect(errorBanner).toBeVisible();
    await expect(errorBanner.getByText("Simulated API 500 failure")).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "api-resilience/05-api-error-fallback.png"),
    });

    shouldFail = false;
    await errorBanner.getByRole("button", { name: /Thử lại/i }).click();

    await expect(page.getByTestId("member-card-PM")).toBeVisible();
    await expect(page.getByTestId("member-card-BE")).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "api-resilience/06-api-retry-recovered.png"),
    });
  });

  test("AC5: Mobile viewport (375x812) renders 1-column with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page.getByRole("heading", { name: "QuadCore Studio" })).toBeVisible();
    await expect(page.getByTestId("member-card-PM")).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Check touch target height >= 44px on filter button
    const filterBox = await page.getByRole("button", { name: "PM", exact: true }).boundingBox();
    expect(filterBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "mobile-responsive/07-mobile-375px.png"),
      fullPage: true,
    });
  });
});
