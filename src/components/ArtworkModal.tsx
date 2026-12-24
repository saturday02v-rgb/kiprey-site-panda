
"use client";

import ArtworkImage from "./ArtworkImage";
import ContactButton from "./ContactButton";
import { useEffect } from "react";
import { css } from "../../styled-system/css";
import type { Artwork } from "../data/artworks";

type ArtworkModalProps = {
  artwork: Artwork | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export default function ArtworkModal({
  artwork,
  onClose,
  onPrevious,
  onNext,
}: ArtworkModalProps) {
  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector("[data-contact-modal='true']")) return;
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious();
      if (event.key === "ArrowRight") onNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [artwork, onClose, onPrevious, onNext]);

  if (!artwork) return null;

  const isCommission =
    artwork.collection.trim().toLowerCase() === "commissions";

  const arrowStyle = {
    position: "absolute" as const,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 210,
    width: "64px",
    height: "100px",
    border: "none",
    backgroundColor: "transparent",
    color: "#FFFFFF",
    fontSize: "76px",
    fontWeight: "300",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.25s ease",
  };

  return (
    <div
      onClick={onClose}
      className={css({
        position: "fixed",
        inset: 0,
        zIndex: 200,
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      })}
    >
      {/* Modal window */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={artwork.title}
        onClick={(event) => event.stopPropagation()}
        className={css({
          position: "relative",
          display: "flex",
          flexDirection: {
            base: "column",
            md: "row",
          },
          width: "fit-content",
          maxWidth: "90vw",
          maxHeight: "90vh",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          boxSizing: "border-box",
        })}
      >
        {/* Artwork */}
        <div
          style={{
            width: `min(60vw, calc(90vh * ${artwork.aspectRatio}))`,
            aspectRatio: artwork.aspectRatio,
          }}
          className={css({
            position: "relative",
            flexShrink: 1,
            minWidth: 0,
            maxWidth: "100%",
            maxHeight: "90vh",
            backgroundColor: "#FFFFFF",
          })}
        >
          <ArtworkImage
            artwork={artwork}
            mode="cover"
            sizes="(max-width: 768px) 90vw, 60vw"
          />
        </div>

        {/* Description */}
        <div
          className={css({
            position: "relative",
            flexShrink: 0,
            width: {
              base: "100%",
              md: "380px",
            },
            minHeight: {
              base: "300px",
              md: "auto",
            },
            padding: {
              base: "48px 24px 32px",
              md: "64px 40px",
            },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "20px",
            overflowY: "auto",
          })}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={css({
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "transparent",
              border: "none",
              color: "#2D4620",
              fontSize: "28px",
              cursor: "pointer",
            })}
          >
            ×
          </button>

          <h2
            className={css({
              color: "#2D4620",
              fontSize: "32px",
              fontWeight: "400",
              lineHeight: "1.2",
            })}
          >
            {artwork.title}
          </h2>

          <p
            className={css({
              color: "#91475B",
              fontSize: "12px",
              lineHeight: "1.5",
              margin: "-12px 0 0",
            })}
          >
            {artwork.medium} · {artwork.size}
          </p>

          <div
            className={css({
              width: "40px",
              height: "1px",
              backgroundColor: "#B89291",
            })}
          />

          <p
            className={css({
              color: "#73764F",
              fontSize: "15px",
              lineHeight: "1.8",
              marginTop: "12px",
            })}
          >
            {artwork.description}
          </p>

          {!isCommission && (
            <div
              className={css({
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                color: "#2D4620",
                fontSize: "14px",
              })}
            >
              <p className={css({ margin: 0 })}>
                <strong>Collection:</strong> {artwork.collection}
              </p>
              <p className={css({ margin: 0 })}>
                <strong>Status:</strong> {artwork.status}
              </p>
              <p className={css({ margin: 0 })}>
                <strong>Price:</strong>{" "}
                {artwork.status === "Sold" ||
                artwork.status === "Private Collection"
                  ? "Not for sale"
                  : artwork.price}
              </p>
            </div>
          )}

          {!isCommission && artwork.status === "Available" && (
            <ContactButton
              label="Contact me"
              subject={`Artwork enquiry: ${artwork.title}`}
              message={`Hello Tina, I'm interested in "${artwork.title}" from the ${artwork.collection} collection. Could you please tell me more about it?`}
            />
          )}
        </div>
      </div>

      {/* Previous arrow — outside modal window */}
      <button
  type="button"
  onClick={(event) => {
    event.stopPropagation();
    onPrevious();
  }}
  onMouseEnter={(event) => {
    event.currentTarget.style.color = "#B89291";
  }}
  onMouseLeave={(event) => {
    event.currentTarget.style.color = "#FFFFFF";
  }}
  aria-label="Previous artwork"
  style={{
    ...arrowStyle,
    left: "clamp(12px, 3vw, 48px)",
  }}
>
  ‹
</button>

      {/* Next arrow — outside modal window */}
      <button
  type="button"
  onClick={(event) => {
    event.stopPropagation();
    onNext();
  }}
  onMouseEnter={(event) => {
    event.currentTarget.style.color = "#B89291";
  }}
  onMouseLeave={(event) => {
    event.currentTarget.style.color = "#FFFFFF";
  }}
  aria-label="Next artwork"
  style={{
    ...arrowStyle,
    right: "clamp(12px, 3vw, 48px)",
  }}
>
  ›
</button>
    </div>
  );
}
