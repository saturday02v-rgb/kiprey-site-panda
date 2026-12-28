import Image from "next/image";
import { css } from "../../../styled-system/css";
import NewsletterSignup from "../../components/NewsletterSignup";
import ArtworkImage from "../../components/ArtworkImage";
import { artworks } from "../../data/artworks";

const featuredArtwork = artworks.find(
  (artwork) => artwork.id === "between-the-leaves",
);

export default function SubscribePage() {
  if (!featuredArtwork) return null;

  return (
    <section
      className={css({
        position: "relative",
        isolation: "isolate",
        width: "100%",
        height: { base: "auto", lg: "100svh" },
        minHeight: { base: "100svh", lg: "600px" },
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundColor: "#35472C",
        display: { base: "flex", lg: "block" },
        flexDirection: "column",
        alignItems: "center",
        gap: { base: "28px", lg: 0 },
        padding: { base: "104px 6% 40px", lg: 0 },
      })}
    >
      <Image
        src={featuredArtwork.image}
        alt=""
        fill
        priority
        sizes="100vw"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          filter: "blur(10px)",
          transform: "scale(1.4)",
          opacity: 0.8,
          zIndex: 0,
        }}
      />

      <div
        className={css({
          position: { base: "relative", lg: "absolute" },
          zIndex: 2,
          left: { base: "auto", lg: "6%" },
          top: { base: "auto", lg: "50%" },
          transform: { base: "none", lg: "translateY(-50%)" },
          width: { base: "100%", lg: "36%" },
          maxWidth: { base: "none", lg: "520px" },
          order: { base: 2, lg: 0 },
        })}
      >
        <NewsletterSignup layout="hero" />
      </div>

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
          zIndex: 1,
          order: { base: 1, lg: 0 },
        })}
      >
        <div
          style={{ aspectRatio: featuredArtwork.aspectRatio }}
          className={css({
            position: "relative",
            width: { base: "min(68vw, 280px)", lg: "auto" },
            height: { base: "auto", lg: "100%" },
            maxWidth: "100%",
            backgroundColor: "rgba(255,255,255,0.06)",
            borderRadius: "16px",
            overflow: "hidden",
          })}
        >
          <ArtworkImage
            artwork={featuredArtwork}
            mode="cover"
            sizes="55vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
