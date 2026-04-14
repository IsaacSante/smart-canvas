import type { Block } from "../types";

export function VideoBlock({ block }: { block: Block }) {
  return (
    <div className="block block-video">
      {/* Figure label */}
      <span className="figure-label">{block.figure_id} <span className="block-type-tag">VID</span></span>

      {/* Play icon */}
      <div className="video-play-icon">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="15" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <polygon points="13,10 13,22 23,16" fill="rgba(255,255,255,0.4)" />
        </svg>
      </div>

      {/* Video label */}
      <div className="video-label">
        <span className="video-source">{block.source}</span>
        {block.title && <span className="video-title">{block.title}</span>}
      </div>
    </div>
  );
}
