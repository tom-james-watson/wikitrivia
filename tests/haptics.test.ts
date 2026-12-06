import assert from "node:assert/strict";
import { test } from "node:test";
import {
  stopHaptics,
  tickForMovedGap,
  vibrateForPlacement,
} from "../lib/haptics";

function withVibrate(
  vibrate: Navigator["vibrate"] | undefined,
  run: () => void,
) {
  const descriptor = Object.getOwnPropertyDescriptor(navigator, "vibrate");
  Object.defineProperty(navigator, "vibrate", {
    configurable: true,
    value: vibrate,
  });
  try {
    run();
  } finally {
    if (descriptor) {
      Object.defineProperty(navigator, "vibrate", descriptor);
    } else {
      Reflect.deleteProperty(navigator, "vibrate");
    }
  }
}

test("only moves between different visible gaps tick, without queued pulses", () => {
  const patterns: VibratePattern[] = [];
  withVibrate(
    (pattern) => {
      patterns.push(typeof pattern === "number" ? pattern : [...pattern]);
      return true;
    },
    () => {
      let last = -Infinity;
      last = tickForMovedGap(null, 0, 0, last);
      last = tickForMovedGap(0, 0, 10, last);
      last = tickForMovedGap(0, null, 20, last);
      assert.deepEqual(patterns, []);

      last = tickForMovedGap(0, 1, 25, last);
      last = tickForMovedGap(1, 2, 30, last);
      assert.equal(last, 25);
      last = tickForMovedGap(2, 1, 80, last);
      assert.equal(last, 80);
      assert.deepEqual(patterns, [18, 18]);
    },
  );
});

test("right gets one pulse, wrong gets two, and turning off cancels the pattern", () => {
  const patterns: VibratePattern[] = [];
  withVibrate(
    (pattern) => {
      patterns.push(typeof pattern === "number" ? pattern : [...pattern]);
      return true;
    },
    () => {
      vibrateForPlacement(true);
      vibrateForPlacement(false);
      stopHaptics();
      assert.deepEqual(patterns, [50, [32, 45, 32], 0]);
    },
  );
});

test("vibration is optional even if the browser throws", () => {
  withVibrate(undefined, () => {
    assert.doesNotThrow(() => vibrateForPlacement(true));
  });
  withVibrate(
    () => {
      throw new Error("not allowed");
    },
    () => {
      assert.doesNotThrow(() => vibrateForPlacement(false));
    },
  );
});
