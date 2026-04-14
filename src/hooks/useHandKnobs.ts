import { useRef, useCallback } from "react";

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface KnobState {
  active: boolean;
  /** Raw angle (degrees) of thumb→index line */
  angle: number;
  /** Smoothed angle for UI needle */
  smoothAngle: number;
  thumbPos: { x: number; y: number };
  indexPos: { x: number; y: number };
  /** Wrist (landmark 0) — normalized 0-1 */
  wristPos: { x: number; y: number };
  /** Center of palm — midpoint of wrist and middle-finger MCP (landmark 9) */
  centerPos: { x: number; y: number };
  /** Smoothed center for UI positioning */
  smoothCenter: { x: number; y: number };
  /** Distance from index tip to wrist — raw hand span for sizing */
  handSpan: number;
  /** Smoothed hand span */
  smoothSpan: number;
  /** Distance between thumb and index tips */
  pinchDist: number;
  /** Whether the knob line is long enough to be "engaged" */
  engaged: boolean;
}

export interface KnobsOutput {
  left: KnobState;
  right: KnobState;
}

const DEAD_KNOB: KnobState = {
  active: false,
  angle: 0,
  smoothAngle: 0,
  thumbPos: { x: 0, y: 0 },
  indexPos: { x: 0, y: 0 },
  wristPos: { x: 0, y: 0 },
  centerPos: { x: 0, y: 0 },
  smoothCenter: { x: 0, y: 0 },
  handSpan: 0,
  smoothSpan: 0,
  pinchDist: 0,
  engaged: false,
};

// Thumb-to-index distance must exceed this to engage rotation tracking.
// ~22% of normalized space ≈ fingers clearly spread apart.
const ENGAGE_THRESHOLD = 0.1;

// Degrees of accumulated rotation per tick event
// Left hand (topics) is intentionally less sensitive than right (stack).
const TICK_DEGREES_LEFT = 60;
const TICK_DEGREES_RIGHT = 15;

// Smoothing factors (higher = smoother / more lag)
const ANGLE_SMOOTH = 0.7;
const POS_SMOOTH = 0.75;
const SPAN_SMOOTH = 0.8;

function angleDeg(a: HandLandmark, b: HandLandmark): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (deg < 0) deg += 360;
  return deg;
}

function dist2d(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

/** Shortest signed angle difference handling 0/360 wraparound */
function angleDiff(from: number, to: number): number {
  let d = to - from;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

/** Lerp an angle correctly around the 0/360 boundary */
function lerpAngle(from: number, to: number, t: number): number {
  const diff = angleDiff(from, to);
  let result = from + diff * t;
  if (result < 0) result += 360;
  if (result >= 360) result -= 360;
  return result;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface HandState {
  prevAngle: number | null;
  accum: number;
  smoothAngle: number;
  smoothCenterX: number;
  smoothCenterY: number;
  smoothSpan: number;
  wasActive: boolean;
}

function makeHandState(): HandState {
  return {
    prevAngle: null,
    accum: 0,
    smoothAngle: 0,
    smoothCenterX: 0,
    smoothCenterY: 0,
    smoothSpan: 0,
    wasActive: false,
  };
}

export function useHandKnobs(
  onLeftTick?: (direction: 1 | -1) => void,
  onRightTick?: (direction: 1 | -1) => void
) {
  const leftState = useRef<HandState>(makeHandState());
  const rightState = useRef<HandState>(makeHandState());

  const processHands = useCallback(
    (
      landmarks: HandLandmark[][],
      handedness: { categoryName: string }[][]
    ): KnobsOutput => {
      let left: KnobState = { ...DEAD_KNOB };
      let right: KnobState = { ...DEAD_KNOB };

      for (let i = 0; i < landmarks.length; i++) {
        const lms = landmarks[i];
        const label = handedness[i]?.[0]?.categoryName;
        if (!lms || lms.length < 21) continue;

        const thumb = lms[4];  // thumb tip
        const index = lms[8];  // index tip
        const wrist = lms[0];  // wrist
        const midMcp = lms[9]; // middle finger MCP — center of palm

        const pinchD = dist2d(thumb, index);
        const engaged = pinchD > ENGAGE_THRESHOLD;
        const ang = angleDeg(thumb, index);
        const span = dist2d(index, wrist);
        const cx = (wrist.x + midMcp.x) / 2;
        const cy = (wrist.y + midMcp.y) / 2;

        const isRight = label === "Right";
        const hs = isRight ? rightState.current : leftState.current;
        const onTick = isRight ? onRightTick : onLeftTick;

        // Initialize smoothed values on first detection
        if (!hs.wasActive) {
          hs.prevAngle = null;
          hs.accum = 0;
          hs.smoothAngle = ang;
          hs.smoothCenterX = cx;
          hs.smoothCenterY = cy;
          hs.smoothSpan = span;
        }

        // Smooth position and span
        const blendPos = 1 - POS_SMOOTH;
        const blendSpan = 1 - SPAN_SMOOTH;
        hs.smoothCenterX = lerp(hs.smoothCenterX, cx, blendPos);
        hs.smoothCenterY = lerp(hs.smoothCenterY, cy, blendPos);
        hs.smoothSpan = lerp(hs.smoothSpan, span, blendSpan);

        // Smooth angle with circular interpolation
        const blendAngle = 1 - ANGLE_SMOOTH;
        hs.smoothAngle = engaged
          ? lerpAngle(hs.smoothAngle, ang, blendAngle)
          : lerpAngle(hs.smoothAngle, ang, blendAngle * 0.5);

        // Rotation tracking — only when engaged
        const tickDeg = isRight ? TICK_DEGREES_RIGHT : TICK_DEGREES_LEFT;
        if (engaged && hs.prevAngle !== null) {
          const delta = angleDiff(hs.prevAngle, ang);
          hs.accum += delta;

          while (hs.accum >= tickDeg) {
            hs.accum -= tickDeg;
            onTick?.(1);
          }
          while (hs.accum <= -tickDeg) {
            hs.accum += tickDeg;
            onTick?.(-1);
          }
        }

        hs.prevAngle = engaged ? ang : null;
        if (!engaged) {
          // Bleed off accumulated rotation when disengaged
          hs.accum *= 0.8;
        }
        hs.wasActive = true;

        const state: KnobState = {
          active: true,
          angle: ang,
          smoothAngle: hs.smoothAngle,
          thumbPos: { x: thumb.x, y: thumb.y },
          indexPos: { x: index.x, y: index.y },
          wristPos: { x: wrist.x, y: wrist.y },
          centerPos: { x: cx, y: cy },
          smoothCenter: { x: hs.smoothCenterX, y: hs.smoothCenterY },
          handSpan: span,
          smoothSpan: hs.smoothSpan,
          pinchDist: pinchD,
          engaged,
        };

        if (isRight) {
          right = state;
        } else {
          left = state;
        }
      }

      // Reset state when hand disappears
      if (!left.active) {
        const ls = leftState.current;
        ls.wasActive = false;
        ls.prevAngle = null;
        ls.accum = 0;
      }
      if (!right.active) {
        const rs = rightState.current;
        rs.wasActive = false;
        rs.prevAngle = null;
        rs.accum = 0;
      }

      return { left, right };
    },
    [onLeftTick, onRightTick]
  );

  return { processHands };
}