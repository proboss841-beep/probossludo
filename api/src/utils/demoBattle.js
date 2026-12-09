import { randomInt } from "node:crypto";
import { MIN_STAKE_PAISE, STAKE_STEP_PAISE } from "../lib/shared/prize.js";
import { CONTEST_STATES } from "../lib/shared/contestStates.js";

const DEMO_NAME_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DEMO_NAME_LENGTH = 5;
export const MAX_DEMO_STAKE_PAISE = 5_000_000 - STAKE_STEP_PAISE; // Highest ₹50 increment below ₹50,000
export const MAX_OPEN_DEMO_STAKE_PAISE = 500_000; // ₹5,000
export const MIN_RUNNING_MATCHES = 3;
const RUNNING_PREVIEW_INTERVAL_MS = 20 * 60_000;
let previewWindowStart;
let runningPreviews;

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

export function randomDemoStake(previousStake, maxStakePaise = MAX_DEMO_STAKE_PAISE) {
  const stakeCount = (maxStakePaise - MIN_STAKE_PAISE) / STAKE_STEP_PAISE + 1;
  const previousIndex = (previousStake - MIN_STAKE_PAISE) / STAKE_STEP_PAISE;
  const hasPreviousStake =
    Number.isInteger(previousIndex) && previousIndex >= 0 && previousIndex < stakeCount;
  const index = randomInt(stakeCount - (hasPreviousStake ? 1 : 0));
  const selectedIndex = hasPreviousStake && index >= previousIndex ? index + 1 : index;
  return MIN_STAKE_PAISE + selectedIndex * STAKE_STEP_PAISE;
}

export function createRotatedDemoBattle(previous = {}, maxStakePaise = MAX_DEMO_STAKE_PAISE) {
  const previousNames = [previous.dummyName, previous.dummyOpponentName].map(demoPlayerName);
  const name = randomDemoName(previousNames);
  const opponentName = randomDemoName([...previousNames, name]);

  return {
    name,
    opponentName,
    stakePaise: randomDemoStake(previous.stake, maxStakePaise),
  };
}

// Keep fallback cards stable between refreshes. These previews only exist in the feed.
export function getRunningPreviews() {
  const windowStart = Math.floor(Date.now() / RUNNING_PREVIEW_INTERVAL_MS) * RUNNING_PREVIEW_INTERVAL_MS;
  if (windowStart === previewWindowStart) return runningPreviews;

  previewWindowStart = windowStart;
  runningPreviews = Array.from({ length: MIN_RUNNING_MATCHES }, (_, slot) => {
    const { name, opponentName, stakePaise } = createRotatedDemoBattle();
    return {
      _id: `running-preview-${slot + 1}`,
      status: CONTEST_STATES.RUNNING,
      createdAt: new Date(windowStart),
      isDummy: true,
      dummyName: name,
      dummyOpponentName: opponentName,
      stake: stakePaise,
      players: [{ seat: 1 }, { seat: 2 }],
      isParticipant: () => false,
    };
  });
  return runningPreviews;
}
