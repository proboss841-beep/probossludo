import { randomInt } from "node:crypto";
import { MIN_STAKE_PAISE, STAKE_STEP_PAISE } from "../lib/shared/prize.js";

const DEMO_NAME_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DEMO_NAME_LENGTH = 5;
export const MAX_DEMO_STAKE_PAISE = 5_000_000 - STAKE_STEP_PAISE; // Highest ₹50 increment below ₹50,000
const STAKE_COUNT = (MAX_DEMO_STAKE_PAISE - MIN_STAKE_PAISE) / STAKE_STEP_PAISE + 1;

export function demoPlayerName(name) {
  return name?.replace(/^demo\s+/i, "").trim();
}

function randomDemoName(excludedNames) {
  let name;
  do {
    name = Array.from({ length: DEMO_NAME_LENGTH }, () =>
      DEMO_NAME_ALPHABET[randomInt(DEMO_NAME_ALPHABET.length)]
    ).join("");
  } while (excludedNames.includes(name));
  return name;
}

export function randomDemoStake(previousStake) {
  const previousIndex = (previousStake - MIN_STAKE_PAISE) / STAKE_STEP_PAISE;
  const hasPreviousStake =
    Number.isInteger(previousIndex) && previousIndex >= 0 && previousIndex < STAKE_COUNT;
  const index = randomInt(STAKE_COUNT - (hasPreviousStake ? 1 : 0));
  const selectedIndex = hasPreviousStake && index >= previousIndex ? index + 1 : index;
  return MIN_STAKE_PAISE + selectedIndex * STAKE_STEP_PAISE;
}

export function createRotatedDemoBattle(previous = {}) {
  const previousNames = [previous.dummyName, previous.dummyOpponentName].map(demoPlayerName);
  const name = randomDemoName(previousNames);
  const opponentName = randomDemoName([...previousNames, name]);

  return {
    name,
    opponentName,
    stakePaise: randomDemoStake(previous.stake),
  };
}
