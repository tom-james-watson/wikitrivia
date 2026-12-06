import React from "react";
import { HAPTICS_STORAGE_KEY, stopHaptics } from "./haptics";

export function useHaptics() {
  const [supported, setSupported] = React.useState(false);
  const [enabled, setEnabled] = React.useState(true);

  React.useEffect(() => {
    setSupported(typeof navigator.vibrate === "function");
    try {
      setEnabled(window.localStorage.getItem(HAPTICS_STORAGE_KEY) !== "off");
    } catch {
      // The preference still works for the current board without storage.
    }
  }, []);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    if (!next) {
      stopHaptics();
    }
    try {
      window.localStorage.setItem(HAPTICS_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Storage can be blocked even in browsers that support vibration.
    }
  }

  return { enabled: supported && enabled, supported, toggle };
}
