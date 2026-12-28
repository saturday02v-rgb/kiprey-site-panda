import Image from "next/image";
import { Caveat } from "next/font/google";
import { css } from "../../styled-system/css";
import ActionLink from "../components/ActionLink";
import { artworks } from "../data/artworks";

const caveat = Caveat({ subsets: ["latin"], weight: ["400"] });
const featuredArtwork = artworks.find(
  (artwork) => artwork.id === "between-the-leaves",
);

export default function NotFound() {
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
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 2,
          width: "calc(100% - 48px)",
          maxWidth: "620px",
          color: "#FFFFFF",
          textAlign: "center",
        })}
      >
        <p
          className={`${caveat.className} ${css({
            margin: 0,
            color: "#91475B",
            fontSize: { base: "72px", lg: "clamp(92px, 10vw, 140px)" },
            lineHeight: 0.9,
          })}`}
        >
          404
        </p>
        <h1
          className={css({
            margin: "12px 0 16px",
            color: "#FFFFFF",
            fontSize: { base: "26px", lg: "32px" },
            fontWeight: "500",
            lineHeight: 1.2,
          })}
        >
          This page has wandered off
        </h1>
        <p
          className={css({
            maxWidth: "38ch",
            margin: "0 auto 28px",
            color: "#FFFFFF",
            fontSize: "16px",
            lineHeight: 1.7,
          })}
        >
          We couldn’t find the page you’re looking for. Let’s get you back to
          the paintings.
        </p>
        <ActionLink href="/" variant="primary">
          Back to home
        </ActionLink>
      </div>
    </section>
  );
}
