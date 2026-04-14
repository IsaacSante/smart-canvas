import type { Block } from "../types";
import { DitheredImage } from "./DitheredImage";

export function ImageBlock({ block }: { block: Block }) {
  return (
    <div className="block block-image">
      {/* Image area */}
      <div className="image-frame">
        {/* Corner registration marks */}
        <div className="corner-mark top-left" />
        <div className="corner-mark top-right" />
        <div className="corner-mark bottom-left" />
        <div className="corner-mark bottom-right" />

        {/* Figure label */}
        <span className="figure-label">{block.figure_id} <span className="block-type-tag">IMG</span></span>

        {/* Source label */}
        {block.source && (
          <span className="source-label">SRC: {block.source}</span>
        )}

        {/* Image */}
        {block.url && <DitheredImage src={block.url} alt={block.title} />}
      </div>

      {/* Text description below image */}
      <div className="image-caption">
        {block.title && <span className="image-caption-title">{block.title}</span>}
        {(block.hover_body || block.body) && (
          <p className="image-caption-body">{block.hover_body || block.body}</p>
        )}
        {block.tags && block.tags.length > 0 && (
          <div className="image-caption-tags">
            {block.tags.map((tag) => (
              <span key={tag} className="hover-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
