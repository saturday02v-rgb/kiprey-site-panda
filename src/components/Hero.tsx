
"use client";

import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { useState } from "react";
import { css } from "../../styled-system/css";

import ArtworkImage from "./ArtworkImage";
import ArtworkModal from "./ArtworkModal";
import { artworks } from "../data/artworks";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Hero() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const heroArtworkIndex = artworks.findIndex(
    (artwork) => artwork.id === "minding-own-business"
  );

  const selectedArtwork =
    selectedIndex !== null ? artworks[selectedIndex] : null;

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? heroArtworkIndex
        : (current - 1 + artworks.length) % artworks.length
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null
        ? heroArtworkIndex
        : (current + 1) % artworks.length
    );
  };

  return (
    <>
      <section
        className={css({
          position: "relative",
          width: "100%",
          height: "100svh",
          minHeight: "600px",
          overflow: "hidden",
          backgroundColor: "#35472C",
        })}
      >
        {/* Blurred background */}
        <Image
          src="/images/hero-cat.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "left top",
            filter: "blur(10px)",
            transform: "scale(1.4)",
            transformOrigin: "left top",
            opacity: 0.8,
          }}
        />

        {/* Foreground painting */}
        <div
          className={css({
            position: "absolute",
            top: "100px",
            right: "1%",
            width: "55%",
            height: "80%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          })}
        >
          <button
            type="button"
            onClick={() => {
              if (heroArtworkIndex !== -1) {
                setSelectedIndex(heroArtworkIndex);
              }
            }}
            disabled={heroArtworkIndex === -1}
            aria-label="View Minding Own Business"
            className={css({
              position: "relative",
              display: "block",
              width: "min(100%, 80%)",
              aspectRatio: "1 / 1",
              overflow: "hidden",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: "16px",
              padding: 0,
              cursor: "pointer",
            })}
          >
            {heroArtworkIndex !== -1 && (
              <ArtworkImage
                artwork={artworks[heroArtworkIndex]}
                mode="cover"
                sizes="50vw"
                className={css({
                  transition: "transform 0.5s ease",
                  _hover: {
                    transform: "scale(1.05)",
                  },
                })}
              />
            )}
          </button>
        </div>

        {/* Text content */}
        <div
          className={css({
            position: "absolute",
            zIndex: 2,
            left: "6%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "36%",
            maxWidth: "520px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "24px",
          })}
        >
<div
  className={css({
    position: "relative",
    width: "max-content",
  })}
>
  <h1
    className={`${caveat.className} ${css({
      fontSize: "clamp(80px, 9vw, 130px)",
      fontWeight: "400",
      lineHeight: "0.95",
      color: "#B89291",
      margin: 0,
      whiteSpace: "nowrap",
    })}`}
  >
    Tina Kiprey
  </h1>

  <p
    className={css({
      position: "absolute",
      left: "60%",
      width: "38%",
      top: "88%",
      textAlign: "center",
      fontSize: "12px",
      fontWeight: "500",
      letterSpacing: "0.18em",
      lineHeight: "1",
      color: "#B89291",
      textTransform: "uppercase",
      margin: 0,
      whiteSpace: "nowrap",
    })}
  >
    Fine Artist
  </p>
</div>

<p
  className={css({
    fontSize: "clamp(14px, 1.3vw, 16px)",
    fontWeight: "400",
    lineHeight: "1.7",
    color: "#FFFFFF",
    margin: 0,
  })}
>
  I’m drawn to the contrasts and unexpected sides of life — domestic
  cats wandering through the wild, beauty found in unlikely places,
  and quiet stories of vulnerability, tenderness and resilience.
</p>

          <Link
            href="/gallery"
            className={css({
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px 28px",
              marginTop: "8px",
              backgroundColor: "#2D4620",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background-color 0.25s ease",
              _hover: {
                backgroundColor: "#B89291",
                color: "#2D4620",
              },
            })}
          >
            Explore my work
          </Link>
        </div>
      </section>

      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedIndex(null)}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </>
  );
}
