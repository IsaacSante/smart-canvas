interface Props {
  src: string;
  alt?: string;
}

export function DitheredImage({ src, alt }: Props) {
  return (
    <div className="dithered-image-container">
      <img src={src} alt={alt || ""} className="dithered-image" />
    </div>
  );
}
