
"use client";

import Image from "next/image";
import { Caveat } from "next/font/google";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { css } from "../../styled-system/css";

import ArtworkImage from "./ArtworkImage";
import ArtworkModal from "./ArtworkModal";
import ActionLink from "./ActionLink";
import ContactButton from "./ContactButton";
import { artworks } from "../data/artworks";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Hero() {
  const router = useRouter();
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
          isolation: "isolate",
          width: "100%",
          height: { base: "auto", lg: "100svh" },
          minHeight: { base: "100svh", lg: "600px" },
          overflow: "hidden",
          backgroundColor: "#35472C",
          boxSizing: "border-box",
          display: { base: "flex", lg: "block" },
          flexDirection: { base: "column", lg: "row" },
          alignItems: { base: "center", lg: "stretch" },
          gap: { base: "18px", lg: 0 },
          padding: { base: "104px 6% 36px", lg: 0 },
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
            zIndex: 0,
          }}
        />

        {/* Foreground painting */}
        <div
          className={css({
            position: { base: "relative", lg: "absolute" },
            top: { base: "auto", lg: "100px" },
            right: { base: "auto", lg: "1%" },
            width: { base: "100%", lg: "55%" },
            height: { base: "auto", lg: "80%" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            order: { base: 2, lg: 0 },
            zIndex: 1,
          })}
        >
          <button
            type="button"
            onClick={() => {
              if (heroArtworkIndex !== -1) {
                if (window.matchMedia("(max-width: 767px)").matches) {
                  router.push(`/artwork/${artworks[heroArtworkIndex].id}`);
                  return;
                }

                setSelectedIndex(heroArtworkIndex);
              }
            }}
            disabled={heroArtworkIndex === -1}
            aria-label="View Minding Own Business"
            className={css({
              position: "relative",
              display: "block",
              width: { base: "min(68vw, 280px)", lg: "min(100%, 80%)" },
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
            position: { base: "static", lg: "absolute" },
            zIndex: 2,
            left: { base: "auto", lg: "6%" },
            top: { base: "auto", lg: "50%" },
            transform: { base: "none", lg: "translateY(-50%)" },
            width: { base: "100%", lg: "36%" },
            maxWidth: { base: "none", lg: "520px" },
            display: { base: "contents", lg: "flex" },
            flexDirection: { base: "column", lg: "column" },
            alignItems: { base: "center", lg: "flex-start" },
            justifyContent: { base: "center", lg: "flex-start" },
            gap: { base: "0", lg: "24px" },
          })}
        >
<div
  className={css({
    position: "relative",
    width: "max-content",
    display: { base: "flex", lg: "block" },
    flexDirection: "column",
    alignItems: "flex-end",
    order: { base: 1, lg: 0 },
    zIndex: 1,
  })}
>
  <h1
    className={`${caveat.className} ${css({
      fontSize: { base: "clamp(64px, 15vw, 88px)", lg: "clamp(80px, 9vw, 130px)" },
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
      position: { base: "static", lg: "absolute" },
      left: { base: "auto", lg: "60%" },
      width: { base: "auto", lg: "38%" },
      top: { base: "auto", lg: "88%" },
      textAlign: "center",
      fontSize: "12px",
      fontWeight: "500",
      letterSpacing: "0.18em",
      lineHeight: "1",
      color: "#B89291",
      textTransform: "uppercase",
      margin: 0,
      marginTop: { base: "-2px", lg: 0 },
      whiteSpace: "nowrap",
    })}
  >
    Fine Artist
  </p>
</div>

<p
  className={css({
    fontSize: { base: "16px", lg: "clamp(14px, 1.3vw, 16px)" },
    fontWeight: "400",
    lineHeight: "1.7",
    color: "#FFFFFF",
    margin: 0,
    width: { base: "100%", lg: "auto" },
    maxWidth: { base: "36ch", lg: "none" },
    textAlign: { base: "center", lg: "left" },
    order: { base: 3, lg: 0 },
    position: "relative",
    zIndex: 1,
  })}
>
  I’m drawn to the contrasts and unexpected sides of life — domestic
  cats wandering through the wild, beauty found in unlikely places,
  and quiet stories of vulnerability, tenderness and resilience.
</p>

          <div
            className={css({
              display: "flex",
              flexDirection: { base: "column", lg: "row" },
              flexWrap: { base: "nowrap", lg: "wrap" },
              gap: "12px",
              marginTop: "8px",
              alignItems: "center",
              justifyContent: { base: "center", lg: "flex-start" },
              order: { base: 4, lg: 0 },
              position: "relative",
              zIndex: 1,
            })}
          >
            <ActionLink href="/gallery">
              Explore my work
            </ActionLink>
            <ContactButton variant="light-outline" />
          </div>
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
