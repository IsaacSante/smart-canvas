import type { KnobsOutput } from "../hooks/useHandKnobs";

interface Props {
  knobs: KnobsOutput;
  leftLabel: string;
  rightLabel: string;
}

export function KnobOverlay({ knobs, leftLabel, rightLabel }: Props) {
  return (
    <div className="knob-overlay">
      {knobs.left.active && knobs.left.engaged && (
        <KnobVisual knob={knobs.left} label={leftLabel} />
      )}
      {knobs.right.active && knobs.right.engaged && (
        <KnobVisual knob={knobs.right} label={rightLabel} />
      )}

      {/* Ghost fallbacks in corners when no hand */}
      {!knobs.left.active && (
        <div className="knob-hud-ghost knob-hud-ghost-left">
          <div className="knob-ghost-ring" />
          <div className="knob-label">{leftLabel}</div>
          <div className="knob-status">NO HAND</div>
        </div>
      )}
      {!knobs.right.active && (
        <div className="knob-hud-ghost knob-hud-ghost-right">
          <div className="knob-ghost-ring" />
          <div className="knob-label">{rightLabel}</div>
          <div className="knob-status">NO HAND</div>
        </div>
      )}
    </div>
  );
}

function KnobVisual({
  knob,
  label,
}: {
  knob: KnobsOutput["left"];
  label: string;
}) {
  const { engaged, smoothAngle, smoothCenter, indexPos } = knob;

  const dx = (indexPos.x - smoothCenter.x) * window.innerWidth;
  const dy = (indexPos.y - smoothCenter.y) * window.innerHeight;
  const radiusPx = Math.sqrt(dx * dx + dy * dy);
  const sizePx = Math.max(70, radiusPx * 2);

  const rad = (smoothAngle * Math.PI) / 180;

  const style: React.CSSProperties = {
    position: "absolute",
    left: `${smoothCenter.x * 100}%`,
    top: `${smoothCenter.y * 100}%`,
    transform: "translate(-50%, -50%)",
  };

  const ringStyle: React.CSSProperties = {
    width: `${sizePx}px`,
    height: `${sizePx}px`,
  };

  const c = "rgba(0, 255, 65,";

  return (
    <div
      className={`knob-hud ${engaged ? "knob-hud-engaged" : ""}`}
      style={style}
    >
      <div className="knob-ring-container" style={ringStyle}>
        <svg viewBox="0 0 200 200" className="knob-ring-svg">
          <defs>
            <filter id="soft-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Radar sweep — conic arc that fades behind the needle */}
            <clipPath id="radar-clip">
              <circle cx="100" cy="100" r="88" />
            </clipPath>
          </defs>

          {/* Radar sweep trail */}
          <g clipPath="url(#radar-clip)">
            <path
              d={(() => {
                const sweep = 60; // degrees of trail
                const steps = 20;
                const r = 88;
                let d = `M100,100`;
                for (let i = 0; i <= steps; i++) {
                  const a = rad - (i / steps) * (sweep * Math.PI) / 180;
                  d += ` L${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}`;
                }
                d += " Z";
                return d;
              })()}
              fill="url(#sweep-gradient)"
            />
            <defs>
              <linearGradient
                id="sweep-gradient"
                gradientUnits="userSpaceOnUse"
                x1={100 + Math.cos(rad) * 88}
                y1={100 + Math.sin(rad) * 88}
                x2={100 + Math.cos(rad - (60 * Math.PI) / 180) * 88}
                y2={100 + Math.sin(rad - (60 * Math.PI) / 180) * 88}
              >
                <stop offset="0%" stopColor="rgba(220, 40, 40, 0.25)" />
                <stop offset="100%" stopColor="rgba(220, 40, 40, 0)" />
              </linearGradient>
            </defs>
          </g>

          {/* Outer ring — spins slow CW */}
          <g className="ring-outer" filter="url(#soft-glow)">
            <circle
              cx="100" cy="100" r="90"
              fill="none"
              stroke={`${c} 0.5)`}
              strokeWidth="1"
              strokeDasharray="6 4"
            />
            {/* 4 minimal ticks at cardinal points */}
            {[0, 90, 180, 270].map((deg) => {
              const a = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={100 + Math.cos(a) * 84}
                  y1={100 + Math.sin(a) * 84}
                  x2={100 + Math.cos(a) * 90}
                  y2={100 + Math.sin(a) * 90}
                  stroke={`${c} 0.6)`}
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* Inner ring — spins CCW */}
          <g className="ring-inner" filter="url(#soft-glow)">
            <circle
              cx="100" cy="100" r="60"
              fill="none"
              stroke={`${c} 0.25)`}
              strokeWidth="0.7"
              strokeDasharray="3 8"
            />
          </g>

          {/* Needle */}
          <g filter="url(#soft-glow)">
            <line
              x1="100" y1="100"
              x2={100 + Math.cos(rad) * 82}
              y2={100 + Math.sin(rad) * 82}
              stroke={`${c} 0.9)`}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Tip dot */}
            <circle
              cx={100 + Math.cos(rad) * 82}
              cy={100 + Math.sin(rad) * 82}
              r="2.5"
              fill={`${c} 0.9)`}
            />
          </g>

          {/* Center dot */}
          <circle cx="100" cy="100" r="3" fill={`${c} 0.8)`} filter="url(#soft-glow)" />
        </svg>
      </div>
      <div className="knob-label">{label}</div>
      {engaged && (
        <div className="knob-angle">{Math.round(knob.angle)}°</div>
      )}
    </div>
  );
}
