import { test } from "node:test";
import assert from "node:assert/strict";
import { goalDifference, totalGoals } from "../src/score.js";

test("totalGoals adds both scores", () => {
  // Arrange
  const home = 2;
  const away = 1;

  // Act
  const total = totalGoals(home, away);

  // Assert
  assert.equal(total, 3);
});

test("goalDifference subtracts away from home", () => {
  // Arrange
  const home = 3;
  const away = 1;

  // Act
  const difference = goalDifference(home, away);

  // Assert
  assert.equal(difference, 2);
});

test("goalDifference returns a negative result when away leads", () => {
  // Arrange
  const home = 1;
  const away = 3;

  // Act
  const difference = goalDifference(home, away);

  // Assert
  assert.equal(difference, -2);
});

test("goalDifference accepts zero scores", () => {
  // Arrange
  const home = 0;
  const away = 0;

  // Act
  const difference = goalDifference(home, away);

  // Assert
  assert.equal(difference, 0);
});

const invalidScores = [
  ["negative", -1],
  ["fractional", 1.5],
  ["NaN", Number.NaN],
  ["Infinity", Number.POSITIVE_INFINITY],
  ["string", "2"],
  ["null", null],
  ["undefined", undefined],
];

for (const [label, value] of invalidScores) {
  test(`goalDifference throws TypeError for ${label} home score`, () => {
    // Arrange
    const away = 1;

    // Act / Assert
    assert.throws(() => goalDifference(value, away), TypeError);
  });

  test(`goalDifference throws TypeError for ${label} away score`, () => {
    // Arrange
    const home = 1;

    // Act / Assert
    assert.throws(() => goalDifference(home, value), TypeError);
  });
}
