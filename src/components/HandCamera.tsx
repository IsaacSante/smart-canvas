import { useRef, useEffect, useState } from "react";

const VISION_CDN =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm";

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface HandFrameData {
  /** Landmarks with x already mirrored (1-x) so they match the mirrored video */
  landmarks: HandLandmark[][];
  handedness: { categoryName: string }[][];
}

interface Props {
  onFrame?: (data: HandFrameData) => void;
}

// Fingertip landmark indices only
const FINGERTIP_IDS = [4, 8];

export function HandCamera({ onFrame }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    let cancelled = false;
    let animId: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let handLandmarker: any = null;

    async function init() {
      try {
        const vision = await import(
          // @ts-expect-error CDN import
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest"
        );

        const { HandLandmarker, FilesetResolver } = vision;
        const filesetResolver = await FilesetResolver.forVisionTasks(VISION_CDN);

        handLandmarker = await HandLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numHands: 2,
        });

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 1280, height: 720 },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        const video = videoRef.current!;
        video.srcObject = stream;
        await video.play();

        if (!cancelled) {
          setStatus("ready");
          detect();
        }
      } catch (err) {
        console.error("HandCamera init failed:", err);
        if (!cancelled) setStatus("error");
      }
    }

    function detect() {
      if (cancelled) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || !handLandmarker) return;

      const ctx = canvas.getContext("2d")!;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const results = handLandmarker.detectForVideo(video, performance.now());

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const rawLandmarks: HandLandmark[][] = results.landmarks ?? [];
      const handedness = results.handedness ?? [];

      // Mirror all landmarks (x → 1-x) so they align with the CSS-mirrored video
      const mirrored: HandLandmark[][] = rawLandmarks.map((hand) =>
        hand.map((lm) => ({ x: 1 - lm.x, y: lm.y, z: lm.z }))
      );

      const w = canvas.width;
      const h = canvas.height;

      for (const lms of mirrored) {
        // Draw only fingertips
        drawFingertips(ctx, lms, w, h);

        // Draw the thumb→index knob line
        if (lms.length >= 21) {
          drawKnobLine(ctx, lms[4], lms[8], w, h);
        }
      }

      // Send mirrored data to knob system
      onFrameRef.current?.({ landmarks: mirrored, handedness });

      animId = requestAnimationFrame(detect);
    }

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(animId);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream)
          .getTracks()
          .forEach((t) => t.stop());
      }
      if (handLandmarker) {
        handLandmarker.close();
      }
    };
  }, []);

  return (
    <div className="hand-camera-layer">
      <video
        ref={videoRef}
        className="hand-camera-video"
        playsInline
        muted
      />
      {/* Canvas is NOT css-mirrored — we mirror coords in JS instead */}
      <canvas ref={canvasRef} className="hand-camera-canvas" />
      {status === "loading" && (
        <div className="hand-camera-status">LOADING MEDIAPIPE…</div>
      )}
      {status === "error" && (
        <div className="hand-camera-status">CAMERA / MEDIAPIPE UNAVAILABLE</div>
      )}
    </div>
  );
}

// ── Drawing helpers ──────────────────────────────────────────────

/** Draw only the 5 fingertip landmarks */
function drawFingertips(
  ctx: CanvasRenderingContext2D,
  landmarks: HandLandmark[],
  w: number,
  h: number
) {
  for (const id of FINGERTIP_IDS) {
    const lm = landmarks[id];
    if (!lm) continue;
    const x = lm.x * w;
    const y = lm.y * h;

    // Inner dot
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.fill();

    // Outer ring
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** Draw a highlighted line from thumb tip to index tip — the "knob axis" */
function drawKnobLine(
  ctx: CanvasRenderingContext2D,
  thumb: HandLandmark,
  index: HandLandmark,
  w: number,
  h: number
) {
  const tx = thumb.x * w;
  const ty = thumb.y * h;
  const ix = index.x * w;
  const iy = index.y * h;

  // Glow line
  ctx.save();
  ctx.shadowColor = "rgba(212, 43, 43, 0.6)";
  ctx.shadowBlur = 8;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(ix, iy);
  ctx.stroke();
  ctx.restore();

  // Endpoint dots
  for (const [px, py] of [[tx, ty], [ix, iy]]) {
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(212, 43, 43, 0.6)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}