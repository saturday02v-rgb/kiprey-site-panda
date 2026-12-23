
import Image from "next/image";
import type { Artwork } from "../data/artworks";

type ArtworkImageProps = {
  artwork: Artwork;
  mode?: "cover" | "contain";
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export default function ArtworkImage({
  artwork,
  mode = "cover",
  sizes = "100vw",
  className,
  priority = false,
}: ArtworkImageProps) {
  return (
    <Image
      src={artwork.image}
      alt={artwork.title}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{
        objectFit: mode,
      }}
    />
  );
}
