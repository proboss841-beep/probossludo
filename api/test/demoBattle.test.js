import test from "node:test";
import assert from "node:assert/strict";
import { createRotatedDemoBattle, MAX_DEMO_STAKE_PAISE } from "../src/utils/demoBattle.js";
import { MIN_STAKE_PAISE, STAKE_STEP_PAISE } from "../src/lib/shared/prize.js";

test("rotated demo battles use new handles and a valid different stake", () => {
  const previous = {
    dummyName: "Demo ABCDE",
    dummyOpponentName: "Demo FGHIJ",
    stake: 5000,
  };
  const next = createRotatedDemoBattle(previous);

  assert.match(next.name, /^[A-HJ-NP-Z]{5}$/);
  assert.match(next.opponentName, /^[A-HJ-NP-Z]{5}$/);
  assert.notEqual(next.name, "ABCDE");
  assert.notEqual(next.name, "FGHIJ");
  assert.notEqual(next.opponentName, "ABCDE");
  assert.notEqual(next.opponentName, "FGHIJ");
  assert.notEqual(next.name, next.opponentName);
  assert.notEqual(next.stakePaise, previous.stake);
  assert.ok(next.stakePaise >= MIN_STAKE_PAISE);
  assert.ok(next.stakePaise <= MAX_DEMO_STAKE_PAISE);
  assert.equal((next.stakePaise - MIN_STAKE_PAISE) % STAKE_STEP_PAISE, 0);
});
