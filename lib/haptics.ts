export const HAPTICS_STORAGE_KEY = "wikitrivia:haptics";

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

export function vibrateForPlacement(correct: boolean): void {
  vibrate(correct ? CORRECT_PULSE_MS : WRONG_PATTERN_MS);
}

export function stopHaptics(): void {
  vibrate(0);
}
