import assert from "node:assert/strict";
import { test } from "node:test";
import { lessons } from "../src/data/lessons.ts";

test("curated lessons have stable IDs, ordered cards, and unique nonempty answers", () => {
  assert.deepEqual(
    lessons.map(({ id }) => id),
    [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "16",
      "17",
      "18",
      "19",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
    ],
  );

  for (const lesson of lessons) {
    assert.ok(lesson.title.startsWith(`Bài ${lesson.id}:`));
    assert.ok(lesson.cards.length > 0);
    assert.equal(
      new Set(lesson.cards.map(({ id }) => id)).size,
      lesson.cards.length,
    );
    for (const card of lesson.cards) {
      assert.ok(card.prompt.trim());
      assert.ok(card.answer.trim());
      assert.match(
        card.answer,
        /^[\p{Script=Hiragana}\p{Script=Katakana}ー・\s]+$/u,
      );
    }
  }
});

test("curated answers preserve the source kana and short vocabulary phrases", () => {
  const find = (prompt) =>
    lessons
      .flatMap(({ cards }) => cards)
      .find((card) => card.prompt === prompt);
  assert.equal(find("Mỗi tuần").answer, "まいしゅう");
  assert.equal(find("Chạy bộ").answer, "はしります");
  assert.equal(find("Bánh kem").answer, "ケーキ");
  assert.equal(find("Đồ ngọt").answer, "あまい もの");
});

test("curated content excludes sentence prompts, fragments, and empty lessons", () => {
  const allCards = lessons.flatMap(({ cards }) => cards);
  assert.ok(!allCards.some(({ prompt }) => /[?？]/u.test(prompt)));
  assert.ok(!allCards.some(({ prompt }) => prompt.startsWith("Tôi ")));
  assert.ok(
    !allCards.some(({ answer }) =>
      [
        "どこ に いきましょうか",
        "よく ははと はなします",
        "ここから はなさんのいえまで どのぐらい かかりますか",
      ].includes(answer),
    ),
  );
  assert.ok(!lessons.some(({ id }) => id === "14" || id === "15"));
});
