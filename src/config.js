export const VEHICLE_CLASSES = new Set([
  "car",
  "truck",
  "bus",
  "motorcycle",
  "bicycle",
]);

export const CAMERA_CONSTRAINTS = {
  width: { ideal: 1280 },
  height: { ideal: 720 },
  frameRate: { ideal: 30, max: 60 },
};

export const CAMERA_MODES = {
  front: {
    label: "Front watch",
    shortLabel: "Front",
    zoneLabel: "Traffic ahead",
    directionLabel: "ahead",
    facingMode: "environment",
    mirrored: false,
  },
  rear: {
    label: "Rear mirror",
    shortLabel: "Rear",
    zoneLabel: "Traffic behind",
    directionLabel: "behind",
    facingMode: "user",
    mirrored: true,
  },
};

export const MODEL_BASE = "lite_mobilenet_v2";

export const MODEL_FALLBACKS = [
  "lite_mobilenet_v2",
  "mobilenet_v2",
];

export const MODEL_CHOICES = new Set([
  "lite_mobilenet_v2",
  "mobilenet_v2",
  "mobilenet_v1",
  "efficientdet_lite0",
  "rfdetr_nano",
]);

export const EXPERIMENTAL_MODELS = new Set(["efficientdet_lite0", "rfdetr_nano"]);

export const MODEL_LABELS = {
  mobilenet_v1: "COCO SSD V1",
  mobilenet_v2: "COCO SSD V2",
  lite_mobilenet_v2: "COCO SSD Lite",
  efficientdet_lite0: "EfficientDet-Lite0 (experimental)",
  rfdetr_nano: "RF-DETR Nano (experimental)",
};

export const SCORE_THRESHOLD_BY_CLASS = {
  car: 0.45,
  truck: 0.4,
  bus: 0.38,
  motorcycle: 0.42,
  bicycle: 0.46,
};

export const VEHICLE_DIMENSIONS_METERS = {
  car: { width: 1.82, height: 1.47 },
  truck: { width: 2.55, height: 3.2 },
  bus: { width: 2.6, height: 3.15 },
  motorcycle: { width: 0.82, height: 1.16 },
  bicycle: { width: 0.62, height: 1.05 },
};

export const DETECTION_LIMIT = 8;

// COCO-SSD applies this limit before BikSafe removes non-vehicle classes.
// Keep a wider candidate pool so people, signs, and other COCO classes do not
// crowd vehicles out of the result set.
export const DETECTION_CANDIDATE_LIMIT = 32;
export const DETECTION_MIN_SCORE = 0.32;

export const INFERENCE = {
  maxSide: 640,
  targetIntervalMs: 100,
  startingIntervalMs: 120,
};

export const FRESHNESS = {
  // Slower than this is reported, but vehicle alerts keep running.
  degradedFrameAgeMs: 350,
  slowRecoveryMs: 2000,
  // A result already older than this when inference finishes is discarded.
  unsafeFrameAgeMs: 500,
  // A published result ages until the next one arrives. This allows one full
  // inference at the limit above before alerts are declared unavailable.
  expiredFrameAgeMs: 1000,
  firstInferenceGraceMs: 2200,
};

export const TRACKING = {
  smoothingAlpha: 0.58,
  trackIouThreshold: 0.2,
  minAssociationScore: 0.34,
  centerDistanceGate: 1.45,
  sizeRatioGate: 0.38,
  velocitySmoothingAlpha: 0.38,
  predictionMaxDtSeconds: 0.7,
  trackTtlMs: 900,
  holdTtlMs: 450,
  // A vehicle must be detected this many times before it can raise an alert.
  minAlertHits: 2,
  retainedScoreDecay: 0.985,
  minAreaRatio: 0.00025,
  minShortSidePx: 10,
};

export const DISTANCE_ESTIMATION = {
  horizontalFovDegreesDefault: 67,
  horizontalFovDegreesMin: 50,
  horizontalFovDegreesMax: 90,
  calibratedConfidence: 0.86,
  estimatedConfidence: 0.62,
  minDistanceMeters: 1,
  maxDistanceMeters: 60,
};

export const RANGE_FILTER = {
  distanceAlphaMin: 0.18,
  distanceAlphaMax: 0.68,
  distanceResidualScale: 0.035,
  velocityAlpha: 0.24,
  uncertaintyAlpha: 0.28,
  calibratedUncertaintyRatio: 0.08,
  estimatedUncertaintyRatio: 0.16,
  residualUncertaintyWeight: 0.35,
  dangerExitMarginMeters: 1.2,
  warningExitMarginMeters: 2.0,
  downgradeHoldMs: 650,
  conservativeUncertaintyWeight: 0.45,
};

export const THREAT_MODEL = {
  minimumClosingSpeedMps: 0.6,
  warningTtcSeconds: 5,
  dangerTtcSeconds: 2.5,
  corridorLeftRatio: 0.22,
  corridorRightRatio: 0.78,
  minimumPathRelevance: 0.15,
};

export const FALLBACK_RISK_PROFILES = {
  front: {
    far: 0.18,
    medium: 0.46,
    close: 0.72,
  },
  rear: {
    far: 0.16,
    medium: 0.4,
    close: 0.66,
  },
};

export const ZONE_STYLES = {
  CLEAR: {
    color: "#ddff55",
    displayLabel: "MONITORING",
    boxColor: "#ddff55",
  },
  FAR: {
    color: "#ddff55",
    displayLabel: "VEHICLE",
    boxColor: "#ddff55",
  },
  MEDIUM: {
    color: "#ffce55",
    displayLabel: "WARNING",
    boxColor: "#ffce55",
  },
  CLOSE: {
    color: "#ff625c",
    displayLabel: "DANGER",
    boxColor: "#ff625c",
  },
};

export const FEEDBACK_INTERVALS = {
  FAR: 2600,
  MEDIUM: 1400,
  CLOSE: 750,
};

export const AUDIO_PROFILES = {
  FAR: { frequency: 300, duration: 0.08, gain: 0.045, type: "triangle" },
  MEDIUM: { frequency: 520, duration: 0.11, gain: 0.08, type: "sawtooth" },
  CLOSE: { frequency: 760, duration: 0.16, gain: 0.12, type: "square" },
  SYSTEM_FAULT: { frequency: 180, duration: 0.34, gain: 0.1, type: "triangle" },
};

export const HAPTIC_PATTERNS = {
  FAR: [18],
  MEDIUM: [32, 44, 32],
  CLOSE: [52, 36, 52, 36, 72],
  SYSTEM_FAULT: [110, 90, 110, 90, 260],
};

export const SYSTEM_FAULT_INTERVAL_MS = 4000;
