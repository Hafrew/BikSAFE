import { CAMERA_MODES } from "./config.js";

const BLOCKING_HEALTH_STATES = new Set(["RECOVERING", "UNSAFE"]);

// "Starting" is only for a normal first wait. Losing the camera mid-ride also
// empties the snapshot, but reports its own issue and must read as a fault.
function isStarting(snapshot, health) {
  if (snapshot?.updatedAt) return false;
  return !(health?.issues ?? []).some((issue) =>
    BLOCKING_HEALTH_STATES.has(issue.state) &&
    !(issue.code === "detector.stale" && issue.state === "RECOVERING"));
}

// Decides what the whole screen says. Faults always win over vehicles, so an
// old alert colour can never stay up while detection is not running.
export function getScreenSignal({ snapshot, health, mode = "front", paused = false }) {
  if (paused) return { state: "blind", key: "paused", title: "Paused" };
  if (isStarting(snapshot, health)) {
    return { state: "blind", key: "starting", title: "Starting" };
  }
  if (!snapshot?.updatedAt || snapshot.stale || BLOCKING_HEALTH_STATES.has(health?.state)) {
    return { state: "blind", key: "fault", title: "Not watching" };
  }

  const vehicle = snapshot.primary?.label ?? "Vehicle";
  if (snapshot.zone === "CLOSE") {
    return { state: "close", key: "close", title: `${vehicle} close` };
  }
  if (snapshot.zone === "MEDIUM") {
    const direction = (CAMERA_MODES[mode] ?? CAMERA_MODES.front).directionLabel;
    return { state: "near", key: "near", title: `${vehicle} ${direction}` };
  }
  return { state: "watching", key: "watching", title: "" };
}
