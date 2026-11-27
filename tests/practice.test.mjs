import assert from "node:assert/strict";
import { test } from "node:test";
import { isCorrectKanaAnswer } from "../src/lib/practice.ts";

test("answer matching trims only outer whitespace and preserves kana script", () => {
  assert.equal(isCorrectKanaAnswer("  ケーキ  ", "ケーキ"), true);
  assert.equal(isCorrectKanaAnswer("けーき", "ケーキ"), false);
  assert.equal(isCorrectKanaAnswer("ke-ki", "ケーキ"), false);
  assert.equal(isCorrectKanaAnswer("けーき", "けーき"), true);
});
