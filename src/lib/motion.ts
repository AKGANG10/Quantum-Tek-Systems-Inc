/** True when the device asks for less motion, or the visitor pressed "Pause motion". */
export function motionOff() {
  return document.documentElement.dataset.motion === "off" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Sent on `window` when the visitor presses the motion button. */
export const MOTION_EVENT = "qt-motion";
export const MOTION_KEY = "qt-motion";
