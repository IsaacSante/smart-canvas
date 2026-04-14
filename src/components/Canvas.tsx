import { useState, useCallback, useMemo, useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import type { TopicBriefing, Block } from "../types";
import { DitheredImage } from "./DitheredImage";

// Peripheral grid slots around the center (col, row) in a 3x3 grid
// Center is (1,1). These are the 8 surrounding positions.
const PERIPHERAL_SLOTS: [number, number][] = [
  [0, 0], [1, 0], [2, 0],
  [0, 1],         [2, 1],
  [0, 2], [1, 2], [2, 2],
];

// Seeded pseudo-random for deterministic but varied results per session
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomFloatPos(rng: () => number) {
  return {
    side: rng() > 0.5 ? ("left" as const) : ("right" as const),
    top: 10 + rng() * 60,
  };
}

// ── Typewriter ─────────────────────────────────────────────────────
function Typewriter({
  text,
  speed = 20,
  className,
  tag: Tag = "p",
}: {
  text: string;
  speed?: number;
  className?: string;
  tag?: "p" | "h1" | "span";
}) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <Tag className={className}>
      {displayed}
      <span className="typewriter-cursor">|</span>
    </Tag>
  );
}

// ── Ascii Face ─────────────────────────────────────────────────────
const ASCII_FACES = [
  "(o.o)",
  "(-.-)",
  "(^.^)",
  "(o.O)",
  "(._.)",
  "(=.=)",
  "(O.o)",
  "(`.`)",
];

function AsciiFace() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setI((n) => (n + 1) % ASCII_FACES.length);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <pre
      className="ascii-face"
      style={{
        margin: 0,
        fontFamily: "inherit",
        lineHeight: 1.1,
        whiteSpace: "pre",
      }}
    >
      {` ___\n${ASCII_FACES[i]}\n /|\\\n / \\`}
    </pre>
  );
}

function CardVisual({ block }: { block: Block }) {
  if (block.type === "image" && block.url) {
    return (
      <div className="card-visual">
        <DitheredImage src={block.url} alt={block.title} />
      </div>
    );
  }

  if (block.type === "video") {
    return (
      <div className="card-visual card-visual-video">
        <video
          src={block.url}
          muted
          autoPlay
          loop
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    );
  }

  return null;
}

function Card({ block }: { block: Block }) {
  return (
    <div className="card">
      {/* Window bar */}
      <div className="win-bar">
        <div className="win-bar-dots">
          <span className="win-dot" />
          <span className="win-dot" />
          <span className="win-dot" />
        </div>
        <span className="win-bar-label">
          {block.figure_id && <span className="win-bar-id">{block.figure_id}</span>}
          {block.type === "image" ? "IMG" : "VID"}
        </span>
        {block.source && (
          <span className="win-bar-source">{block.source}</span>
        )}
      </div>

      {/* Content area */}
      <CardVisual block={block} />
    </div>
  );
}

export interface CanvasHandle {
  dealCard: () => void;
  undealCard: () => void;
}

interface CanvasProps {
  briefing: TopicBriefing;
  agentText?: string;
  onStackChange?: (current: number, total: number) => void;
  voiceState?: "idle" | "listening" | "transcribing" | "thinking" | "speaking";
  micLevel?: number;
}

export const Canvas = forwardRef<CanvasHandle, CanvasProps>(function Canvas({ briefing, agentText, onStackChange, voiceState, micLevel = 0 }, ref) {
  const rng = useMemo(() => mulberry32(Date.now()), []);

  // Cards remaining in the stack (indices into briefing.blocks)
  const [stackIndices, setStackIndices] = useState<number[]>(() =>
    briefing.blocks.map((_, i) => i)
  );
  // Cards that have been dealt out: blockIndex -> slotIndex in PERIPHERAL_SLOTS
  const [dealt, setDealt] = useState<Map<number, number>>(new Map());
  // History of dealt cards (most recent last) so we can undo
  const [dealHistory, setDealHistory] = useState<number[]>([]);

  // Floating title position — random, persists for session
  const [titlePos] = useState(() => randomFloatPos(() => Math.random()));

  // Floating description position — regenerated each deal,
  // starts on the opposite side of the title
  const [floatPos, setFloatPos] = useState<{
    side: "left" | "right";
    top: number;
  }>(() => ({
    side: titlePos.side === "left" ? "right" : "left",
    top: 10 + Math.random() * 60,
  }));

  // Pick a random available peripheral slot
  const pickRandomSlot = useCallback((): number => {
    const used = new Set(dealt.values());
    const available = PERIPHERAL_SLOTS.map((_, i) => i).filter(
      (i) => !used.has(i)
    );
    if (available.length === 0) return -1;
    return available[Math.floor(rng() * available.length)];
  }, [dealt, rng]);

  const handleClick = useCallback(() => {
    if (stackIndices.length <= 1) return;

    const slot = pickRandomSlot();
    if (slot === -1) return;

    const dismissedIndex = stackIndices[0];
    setDealt((prev) => new Map(prev).set(dismissedIndex, slot));
    setStackIndices((prev) => prev.slice(1));
    setDealHistory((prev) => [...prev, dismissedIndex]);

    // Fresh random position for next card's floating text
    setFloatPos(randomFloatPos(rng));
  }, [stackIndices, pickRandomSlot, rng]);

  const handleUndeal = useCallback(() => {
    if (dealHistory.length === 0) return;

    const lastIndex = dealHistory[dealHistory.length - 1];
    setDealHistory((prev) => prev.slice(0, -1));
    setDealt((prev) => {
      const next = new Map(prev);
      next.delete(lastIndex);
      return next;
    });
    setStackIndices((prev) => [lastIndex, ...prev]);
    setFloatPos(randomFloatPos(rng));
  }, [dealHistory, rng]);

  useImperativeHandle(ref, () => ({ dealCard: handleClick, undealCard: handleUndeal }), [handleClick, handleUndeal]);

  const topIndex = stackIndices[0];

  // Notify parent when current/total changes
  const total = briefing.blocks.length;
  const current = total - stackIndices.length + 1;
  useEffect(() => {
    onStackChange?.(current, total);
  }, [current, total, onStackChange]);

  // ── Connector lines ──────────────────────────────────────────────
  const wrapperRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [linePoints, setLinePoints] = useState<{ x: number; y: number }[]>([]);
  const [stackPoint, setStackPoint] = useState<{ x: number; y: number } | null>(null);
  const [dealtLines, setDealtLines] = useState<
    { x1: number; y1: number; x2: number; y2: number }[]
  >([]);

  useEffect(() => {
    let cancelled = false;
    setLinePoints([]);
    setDealtLines([]);

    function updateLines() {
      if (cancelled) return;
      const wrapper = wrapperRef.current;
      const titleEl = titleRef.current;
      const stack = stackRef.current;
      const desc = wrapper?.querySelector(
        ".floating-description"
      ) as HTMLElement | null;
      if (!wrapper || !stack) return;

      const wr = wrapper.getBoundingClientRect();
      const center = (el: Element) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left - wr.left + r.width / 2,
          y: r.top - wr.top + r.height / 2,
        };
      };

      const stackPt = center(stack);
      setStackPoint(stackPt);
      const points: { x: number; y: number }[] = [];

      // floating title → stack
      if (titleEl) {
        points.push(center(titleEl));
      }

      points.push(stackPt);

      // stack → floating description → back to title
      if (desc) {
        points.push(center(desc));
        if (titleEl) {
          points.push(center(titleEl));
        }
      }

      setLinePoints(points);

      // Lines from the stack center to each dealt card cell
      const dealtCardEls = wrapper.querySelectorAll(".dealt-card");
      const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
      dealtCardEls.forEach((el) => {
        const pt = center(el);
        lines.push({ x1: stackPt.x, y1: stackPt.y, x2: pt.x, y2: pt.y });
      });
      setDealtLines(lines);
    }

    const timeout = setTimeout(updateLines, 200);
    const ro = new ResizeObserver(updateLines);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    window.addEventListener("resize", updateLines);

    return () => {
      cancelled = true;
      setLinePoints([]);
      setDealtLines([]);
      clearTimeout(timeout);
      ro.disconnect();
      window.removeEventListener("resize", updateLines);
    };
  }, [topIndex, dealt]);

  return (
    <div className="canvas-wrapper" ref={wrapperRef}>
      {/* ── Floating title ── */}
      <div
        ref={titleRef}
        className="floating-title-card"
        style={{
          top: `${titlePos.top}%`,
          [titlePos.side]: "48px",
          [titlePos.side === "left" ? "right" : "left"]: "auto",
        }}
      >
        <div className="win-bar">
          <div className="win-bar-dots">
            <span className="win-dot" />
            <span className="win-dot" />
            <span className="win-dot" />
          </div>
          <span className="win-bar-label">BRIEFING</span>
        </div>
        <div className="floating-title-content">
          <Typewriter
            text={briefing.title}
            speed={60}
            className="floating-title-text"
            tag="h1"
          />
        </div>
      </div>

      {/* ── Connector lines ── */}
      <svg className="connector-lines">
        <defs>
          <radialGradient id="mic-glow-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
            <stop offset="40%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {linePoints.length >= 2 && (
          <>
            <polyline
              points={linePoints.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeOpacity="0.85"
            />
            {linePoints.map((p, i) => (
              <circle
                key={`main-${i}`}
                cx={p.x}
                cy={p.y}
                r="4"
                fill="var(--accent)"
                fillOpacity="1"
              />
            ))}
          </>
        )}

        {/* Mic gain visualizer — user-speaking glow at the stack point */}
        {voiceState === "listening" && stackPoint && (() => {
          // Soft curve so low-level signal still moves the needle.
          const norm = Math.min(1, micLevel / 0.08);
          const lvl = Math.pow(norm, 0.55);
          const pulseScale = 1 + lvl * 2.6;
          const coreScale = 1 + lvl * 1.4;
          const pulseOpacity = 0.35 + lvl * 0.55;
          const coreOpacity = 0.85 + lvl * 0.15;
          return (
            <g
              pointerEvents="none"
              style={{
                transform: `translate(${stackPoint.x}px, ${stackPoint.y}px)`,
              }}
            >
              {/* Ambient breathing ring — always alive while listening */}
              <circle
                cx={0}
                cy={0}
                r={36}
                fill="url(#mic-glow-gradient)"
                className="mic-ambient"
              />
              {/* Level-reactive outer glow */}
              <circle
                cx={0}
                cy={0}
                r={36}
                fill="url(#mic-glow-gradient)"
                opacity={pulseOpacity}
                style={{
                  transform: `scale(${pulseScale})`,
                  transformOrigin: "center",
                  transformBox: "fill-box",
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease-out",
                }}
              />
              {/* Solid core */}
              <circle
                cx={0}
                cy={0}
                r={8}
                fill="var(--accent)"
                opacity={coreOpacity}
                style={{
                  transform: `scale(${coreScale})`,
                  transformOrigin: "center",
                  transformBox: "fill-box",
                  transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease-out",
                }}
              />
            </g>
          );
        })()}

        {dealtLines.map((l, i) => (
          <g key={`dealt-line-${i}`}>
            <line
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="var(--accent)"
              strokeWidth="1.75"
              strokeOpacity="0.7"
              strokeDasharray="5 4"
            />
            <circle
              cx={l.x2}
              cy={l.y2}
              r="3"
              fill="var(--accent)"
              fillOpacity="0.9"
            />
          </g>
        ))}
      </svg>

      {/* ── Deal grid ── */}
      <div className="deal-grid">
        {PERIPHERAL_SLOTS.map(([col, row], slotIdx) => {
          const entry = [...dealt.entries()].find(([, s]) => s === slotIdx);
          const block = entry != null ? briefing.blocks[entry[0]] : null;

          return (
            <div
              key={`slot-${slotIdx}`}
              className="deal-cell deal-cell-peripheral"
              style={{
                gridColumn: col + 1,
                gridRow: row + 1,
              }}
            >
              {block && (
                <div className="dealt-card">
                  <Card block={block} />
                </div>
              )}
            </div>
          );
        })}

        {/* Center cell — the stack */}
        <div
          ref={stackRef}
          className="deal-cell deal-cell-center"
          style={{ gridColumn: 2, gridRow: 2 }}
          onClick={handleClick}
        >
          {[...stackIndices].reverse().map((blockIdx, i) => {
            const depth = stackIndices.length - 1 - i;
            const isTop = depth === 0;
            return (
              <div
                key={briefing.blocks[blockIdx].id}
                className={`stack-card ${
                  isTop ? "stack-card-active" : "stack-card-behind"
                }`}
                style={{
                  transform: `translateX(${depth * 40}px) translateY(${
                    depth * 12
                  }px) translateZ(${-depth * 50}px)`,
                  zIndex: stackIndices.length - depth,
                  opacity: depth === 0 ? 1 : Math.max(0, 0.85 - depth * 0.1),
                }}
              >
                <Card block={briefing.blocks[blockIdx]} />
              </div>
            );
          })}

          {stackIndices.length > 1 && (
            <div className="stack-count">{stackIndices.length}</div>
          )}
        </div>
      </div>

      {/* ── Floating description ── */}
      {(() => {
        const topBlock = topIndex != null ? briefing.blocks[topIndex] : undefined;
        const hasContent = topBlock?.hover_body || topBlock?.body;
        if (!hasContent) return null;
        return (
          <div
            key={topIndex}
            className="floating-description"
            style={{
              top: `${floatPos.top}%`,
              [floatPos.side]: "64px",
              [floatPos.side === "left" ? "right" : "left"]: "auto",
            }}
          >
            <div className="win-bar">
              <div className="win-bar-dots">
                <span className="win-dot" />
                <span className="win-dot" />
                <span className="win-dot" />
              </div>
              <span className="win-bar-label">
                {topBlock.type === "image" ? "IMG" : "VID"} — DETAIL
              </span>
            </div>
            <div className="floating-desc-content">
              <Typewriter
                text={topBlock.hover_body || topBlock.body || ""}
                speed={18}
                className="floating-body"
              />
            </div>
          </div>
        );
      })()}

      {/* ── Floating agent response ── */}
      {agentText && (
        <div
          className="floating-description floating-agent"
          style={{
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            top: "auto",
          }}
        >
          <div className="win-bar">
            <div className="win-bar-dots">
              <span className="win-dot" />
              <span className="win-dot" />
              <span className="win-dot" />
            </div>
            <span className="win-bar-label">AGENT</span>
          </div>
          <div className="floating-desc-content" style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
            <AsciiFace />
            <Typewriter
              text={agentText}
              speed={18}
              className="floating-body"
            />
          </div>
        </div>
      )}
    </div>
  );
});