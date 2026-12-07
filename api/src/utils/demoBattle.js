import { randomInt } from "node:crypto";
import { MAX_STAKE_PAISE, MIN_STAKE_PAISE, STAKE_STEP_PAISE } from "../lib/shared/prize.js";

const DEMO_NAME_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DEMO_NAME_LENGTH = 5;
const STAKE_COUNT = Math.floor((MAX_STAKE_PAISE - MIN_STAKE_PAISE) / STAKE_STEP_PAISE) + 1;

function randomDemoName(excludedNames) {
  let name;
  do {
    const handle = Array.from({ length: DEMO_NAME_LENGTH }, () =>
      DEMO_NAME_ALPHABET[randomInt(DEMO_NAME_ALPHABET.length)]
    ).join("");
    name = `Demo ${handle}`;
  } while (excludedNames.includes(name));
  return name;
}

function randomStake(previousStake) {
  const previousIndex = (previousStake - MIN_STAKE_PAISE) / STAKE_STEP_PAISE;
  const hasPreviousStake =
    Number.isInteger(previousIndex) && previousIndex >= 0 && previousIndex < STAKE_COUNT;
  const index = randomInt(STAKE_COUNT - (hasPreviousStake ? 1 : 0));
  const selectedIndex = hasPreviousStake && index >= previousIndex ? index + 1 : index;
  return MIN_STAKE_PAISE + selectedIndex * STAKE_STEP_PAISE;
}

export function createRotatedDemoBattle(previous = {}) {
  const name = randomDemoName([previous.dummyName, previous.dummyOpponentName]);
  const opponentName = randomDemoName([name, previous.dummyName, previous.dummyOpponentName]);

  return {
    name,
    opponentName,
    stakePaise: randomStake(previous.stake),
  };
}
