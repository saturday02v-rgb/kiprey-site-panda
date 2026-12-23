"use client";

import { useState } from "react";
import ArtworkImage from "./ArtworkImage";
import ArtworkModal from "./ArtworkModal";
import { artworks } from "../data/artworks";
import { css } from "../../styled-system/css";

const commissionWorks = artworks.filter(
  (artwork) => artwork.collection.toLowerCase() === "commissions",
);

export default function CommissionWorks() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedWork =
    selectedIndex === null ? null : commissionWorks[selectedIndex];

  return (
    <section>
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
            fontSize: { base: "28px", sm: "36px" },
            fontWeight: "400",
            color: "#2D4620",
            margin: 0,
          })}
        >
          Commissioned works
        </h2>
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
        {commissionWorks.map((work, index) => (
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
                  _hover: { transform: "scale(1.05)" },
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
              ? commissionWorks.length - 1
              : (current - 1 + commissionWorks.length) % commissionWorks.length,
          )
        }
        onNext={() =>
          setSelectedIndex((current) =>
            current === null ? 0 : (current + 1) % commissionWorks.length,
          )
        }
      />
    </section>
  );
}
