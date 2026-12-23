import { test } from "node:test";
import assert from "node:assert/strict";
import { totalGoals } from "../src/score.js";

test("totalGoals adds both scores", () => {
  // Arrange
  const home = 2;
  const away = 1;

  // Act
  const total = totalGoals(home, away);

  // Assert
  assert.equal(total, 3);
});
