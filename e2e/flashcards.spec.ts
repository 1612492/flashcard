import { expect, test } from "@playwright/test";

test("presents the learner interface and accessibility metadata in Vietnamese", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await expect(page).toHaveTitle("Kotoba — Luyện từ vựng tiếng Nhật");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Luyện nhớ từ vựng tiếng Nhật qua thẻ từ theo từng bài học.",
  );
  await expect(page.getByText("18 bài học")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Bài học nhỏ/ }),
  ).toBeVisible();

  const lessonButton = page.getByRole("button", { name: /Bài 6:/ });
  await expect(lessonButton).toContainText("15 thẻ từ vựng");
  await lessonButton.click();

  await expect(
    page.getByRole("progressbar", { name: "Tiến độ bài học" }),
  ).toBeVisible();
  await expect(page.getByText("Hãy viết từ này bằng tiếng Nhật")).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Đáp án tiếng Nhật bằng kana" }),
  ).toBeVisible();
  await expect(
    page.getByText("Hãy dùng đúng hệ chữ kana như trong bài học."),
  ).toBeVisible();
});

test("keeps answers hidden, retries wrong input, and completes one lesson", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Bài học nhỏ/ }),
  ).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /Bài 6:/ }).click();

  const prompt = page.getByRole("heading", { name: "Mỗi tuần" });
  const answer = page.getByRole("textbox", {
    name: "Đáp án tiếng Nhật bằng kana",
  });
  await expect(prompt).toBeVisible();
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
  await expect(page.getByText("まいしゅう", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Kiểm tra" })).toBeDisabled();

  await answer.fill("not the answer");
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText(/Chưa đúng/)).toBeVisible();
  await expect(prompt).toBeVisible();
  await expect(page.getByText("まいしゅう", { exact: true })).toHaveCount(0);

  const answers = [
    "まいしゅう",
    "らいしゅう",
    "こんしゅう",
    "あした",
    "ごろ",
    "いつも",
    "よく",
    "ときどき",
    "はしります",
    "でかけます",
    "およぎます",
    "シャワーをあびます",
    "つくります",
    "かいます",
    "メール",
  ];
  for (let index = 0; index < answers.length; index++) {
    await answer.fill(answers[index]);
    await page.getByRole("button", { name: "Kiểm tra" }).click();
    if (index === 0)
      await expect(
        page.getByRole("heading", { name: "Tuần sau" }),
      ).toBeVisible();
  }

  await expect(page.getByText("Hoàn thành bài học")).toBeVisible();
  await expect(page.getByText(/Bạn đã hoàn thành Bài 6:/)).toBeVisible();
  await page.getByRole("button", { name: /Về danh sách bài học/ }).click();
  await expect(page.getByRole("button", { name: /Bài 7:/ })).toBeVisible();
});

test("requires the exact kana script on the card", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /Bài 11:/ }).click();
  const answer = page.getByRole("textbox", {
    name: "Đáp án tiếng Nhật bằng kana",
  });

  for (const expected of [
    "いつつ",
    "むっつ",
    "ななつ",
    "ぜんぶで",
    "ケーキや",
    "あまい もの",
    "パイ",
    "ドーナツ",
    "クッキー",
  ]) {
    await answer.fill(expected);
    await page.getByRole("button", { name: "Kiểm tra" }).click();
  }

  await expect(page.getByRole("heading", { name: "Bánh kem" })).toBeVisible();
  await answer.fill("けーき");
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(page.getByText(/Chưa đúng/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bánh kem" })).toBeVisible();
  await answer.fill("ケーキ");
  await page.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(
    page.getByRole("heading", { name: "Bánh phô mai" }),
  ).toBeVisible();
});

test("keeps the practice card and touch controls comfortable on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /Bài 6:/ }).click();

  const card = page.getByRole("heading", { name: "Mỗi tuần" });
  const input = page.getByRole("textbox", {
    name: "Đáp án tiếng Nhật bằng kana",
  });
  const check = page.getByRole("button", { name: "Kiểm tra" });
  const header = page.getByRole("link", { name: "Trang chủ Kotoba" });
  const cardBox = await card.boundingBox();
  const inputBox = await input.boundingBox();
  const checkBox = await check.boundingBox();
  await expect(header).toBeVisible();
  await expect(card).toBeVisible();
  expect(cardBox?.y).toBeLessThan(300);
  expect(inputBox?.width).toBeGreaterThan(300);
  expect(inputBox?.height).toBeGreaterThanOrEqual(48);
  expect(checkBox?.height).toBeGreaterThanOrEqual(48);
  expect(checkBox?.width).toBeGreaterThan(300);
});
