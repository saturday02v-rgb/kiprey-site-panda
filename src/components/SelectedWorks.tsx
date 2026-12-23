
"use client";

import ArtworkImage from "./ArtworkImage";
import Link from "next/link";
import { useState } from "react";
import { css } from "../../styled-system/css";
import { artworks } from "../data/artworks";
import ArtworkModal from "./ArtworkModal";

const selectedWorkIds = [
    "girl-with-flowers",
    "watching-the-garden",
    "hunting-fox",
    "minding-own-business",
    "commission_kotucho",
    "commission_t-rex",
  ];
  
  const selectedWorks = artworks.filter((artwork) =>
    selectedWorkIds.includes(artwork.id)
  );

export default function SelectedWorks() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedWork =
    selectedIndex !== null ? selectedWorks[selectedIndex] : null;

  return (
    <section
      className={css({
        backgroundColor: "#FFFFFF",
        padding: "50px 6%",
      })}
    >
      <div
        className={css({
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "48px",
        })}
      >
        <h2
          className={css({
            fontSize: "36px",
            fontWeight: "400",
            color: "#2D4620",
          })}
        >
          Selected Works
        </h2>

        <Link
          href="/gallery"
          className={css({
            color: "#91475B",
            fontSize: "12px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
            _hover: {
              textDecoration: "underline",
            },
          })}
        >
          View all works ↗
        </Link>
      </div>

      <div
        className={css({
          display: "grid",
          gridTemplateColumns: {
            base: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: "36px 24px",
        })}
      >
        {selectedWorks.map((work, index) => (
          <article key={work.id}>
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${work.title}`}
              className={css({
                position: "relative",
                display: "block",
                width: "100%",
                aspectRatio: "3 / 4",
                overflow: "hidden",
                backgroundColor: "#F2F2F2",
                border: "none",
                borderRadius: "16px",
                padding: 0,
                cursor: "pointer",
              })}
            >
              <ArtworkImage
  artwork={work}
  mode="cover"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className={css({
    transition: "transform 0.5s ease",
    _hover: {
      transform: "scale(1.05)",
    },
  })}
/>
            </button>

            <h3
              className={css({
                color: "#2D4620",
                fontSize: "17px",
                fontWeight: "500",
                marginTop: "16px",
              })}
            >
              {work.title}
            </h3>

            <p
              className={css({
                color: "#73764F",
                fontSize: "13px",
                marginTop: "5px",
              })}
            >
              {work.medium} · {work.size}
            </p>
          </article>
        ))}
      </div>

      <ArtworkModal
  artwork={selectedWork}
  onClose={() => setSelectedIndex(null)}
  onPrevious={() =>
    setSelectedIndex((current) =>
      current === null
        ? selectedWorks.length - 1
        : (current - 1 + selectedWorks.length) % selectedWorks.length
    )
  }
  onNext={() =>
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current + 1) % selectedWorks.length
    )
  }
/>
    </section>
  );
}
