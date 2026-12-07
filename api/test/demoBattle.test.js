import test from "node:test";
import assert from "node:assert/strict";
import { createRotatedDemoBattle } from "../src/utils/demoBattle.js";
import { MAX_STAKE_PAISE, MIN_STAKE_PAISE, STAKE_STEP_PAISE } from "../src/lib/shared/prize.js";

test("rotated demo battles use new labeled names and a valid different stake", () => {
  const previous = {
    dummyName: "Demo ABCDE",
    dummyOpponentName: "Demo FGHIJ",
    stake: 5000,
  };
  const next = createRotatedDemoBattle(previous);

  assert.match(next.name, /^Demo [A-HJ-NP-Z]{5}$/);
  assert.match(next.opponentName, /^Demo [A-HJ-NP-Z]{5}$/);
  assert.notEqual(next.name, previous.dummyName);
  assert.notEqual(next.name, previous.dummyOpponentName);
  assert.notEqual(next.opponentName, previous.dummyName);
  assert.notEqual(next.opponentName, previous.dummyOpponentName);
  assert.notEqual(next.name, next.opponentName);
  assert.notEqual(next.stakePaise, previous.stake);
  assert.ok(next.stakePaise >= MIN_STAKE_PAISE);
  assert.ok(next.stakePaise <= MAX_STAKE_PAISE);
  assert.equal((next.stakePaise - MIN_STAKE_PAISE) % STAKE_STEP_PAISE, 0);
});
