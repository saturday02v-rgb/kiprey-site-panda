
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { Artwork } from "../data/artworks";

const loadedArtworkImages = new Set<string>();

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
  const imageRef = useRef<HTMLImageElement>(null);
  const [loadedImage, setLoadedImage] = useState<string | null>(null);
  const imageCacheKey = `${artwork.image}:${sizes}`;
  const isLoaded = loadedImage === imageCacheKey || loadedArtworkImages.has(imageCacheKey);
  const previewSrc = `/images/previews/${artwork.image.split("/").pop()}.jpg`;

  useLayoutEffect(() => {
    if (imageRef.current?.complete && imageRef.current.naturalWidth > 0) {
      loadedArtworkImages.add(imageCacheKey);
      setLoadedImage(imageCacheKey);
    }
  }, [artwork.image, imageCacheKey]);

  return (
    <span style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-12px",
          backgroundImage: `url("${previewSrc}")`,
          backgroundPosition: "center",
          backgroundSize: mode,
          filter: "blur(12px)",
          opacity: isLoaded ? 0 : 1,
          transition: "opacity 220ms ease",
        }}
      />
      <Image
        key={artwork.image}
        src={artwork.image}
        alt={artwork.title}
        ref={imageRef}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        onLoad={() => {
          loadedArtworkImages.add(imageCacheKey);
          setLoadedImage(imageCacheKey);
        }}
        style={{
          objectFit: mode,
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 220ms ease, transform 500ms ease",
        }}
      />
    </span>
  );
}
