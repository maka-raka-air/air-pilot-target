export function totalGoals(home, away) {
  return home + away;
}

function assertScore(name, value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new TypeError(`${name} must be a non-negative integer`);
  }
}

export function goalDifference(home, away) {
  assertScore("home", home);
  assertScore("away", away);
  return home - away;
}
