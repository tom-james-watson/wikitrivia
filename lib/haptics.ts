export const HAPTICS_STORAGE_KEY = "wikitrivia:haptics";

const GAP_TICK_INTERVAL_MS = 45;
const GAP_TICK_MS = 18;
const CORRECT_PULSE_MS = 50;
const WRONG_PATTERN_MS = [32, 45, 32];

function vibrate(pattern: number | number[]): void {
  try {
    if (typeof navigator !== "undefined") {
      navigator.vibrate?.(pattern);
    }
  } catch {
    // Haptics are optional, even when the browser exposes the API.
  }
}

export function tickForMovedGap(
  previousGap: number | null,
  nextGap: number | null,
  now: number,
  lastTickAt: number,
): number {
  if (
    previousGap === null ||
    nextGap === null ||
    previousGap === nextGap ||
    now - lastTickAt < GAP_TICK_INTERVAL_MS
  ) {
    return lastTickAt;
  }

  vibrate(GAP_TICK_MS);
  return now;
}

export function vibrateForPlacement(correct: boolean): void {
  vibrate(correct ? CORRECT_PULSE_MS : WRONG_PATTERN_MS);
}

export function stopHaptics(): void {
  vibrate(0);
}
