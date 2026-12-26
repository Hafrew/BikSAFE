import { VEHICLE_DIMENSIONS_METERS } from "./config.js";

const EDGE_MARGIN_RATIO = 0.01;

export function getCameraFocalLengths(
  frameWidth,
  frameHeight,
  horizontalFovDegrees,
) {
  const horizontalFovRadians = (horizontalFovDegrees * Math.PI) / 180;
  // The configured FOV describes the sensor's long side. Holding the phone in
  // portrait puts that side vertically; it does not change the lens.
  const focalLength =
    Math.max(frameWidth, frameHeight) / (2 * Math.tan(horizontalFovRadians / 2));
  return { focalLengthX: focalLength, focalLengthY: focalLength };
}

export function estimateRangeFromBox({
  className,
  bbox,
  frameWidth,
  frameHeight,
  horizontalFovDegrees,
  focalLengthX,
  focalLengthY,
}) {
  const dimensions = VEHICLE_DIMENSIONS_METERS[className] ?? VEHICLE_DIMENSIONS_METERS.car;
  const fallbackFocal = getCameraFocalLengths(
    frameWidth,
    frameHeight,
    horizontalFovDegrees,
  );
  const fx = Number.isFinite(focalLengthX) ? focalLengthX : fallbackFocal.focalLengthX;
  const fy = Number.isFinite(focalLengthY) ? focalLengthY : fallbackFocal.focalLengthY;
  const boxWidth = Math.max(bbox[2], 1);
  const boxHeight = Math.max(bbox[3], 1);
  const widthEstimate = (dimensions.width * fx) / boxWidth;
  const heightEstimate = (dimensions.height * fy) / boxHeight;

  // A box cut off by the frame edge is smaller than the vehicle, which would
  // read as farther away. Use whichever dimension gives the nearer distance.
  const marginX = frameWidth * EDGE_MARGIN_RATIO;
  const marginY = frameHeight * EDGE_MARGIN_RATIO;
  const widthCut = bbox[0] <= marginX || bbox[0] + bbox[2] >= frameWidth - marginX;
  const heightCut = bbox[1] <= marginY || bbox[1] + bbox[3] >= frameHeight - marginY;
  if (widthCut || heightCut) return Math.min(widthEstimate, heightEstimate);

  const widthWeight = className === "car" || className === "truck" || className === "bus"
    ? 0.65
    : 0.45;
  return widthEstimate * widthWeight + heightEstimate * (1 - widthWeight);
}
