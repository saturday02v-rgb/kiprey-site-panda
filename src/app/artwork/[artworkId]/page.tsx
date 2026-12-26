import Link from "next/link";
import { notFound } from "next/navigation";
import { css } from "../../../../styled-system/css";
import ArtworkImage from "../../../components/ArtworkImage";
import ContactButton from "../../../components/ContactButton";
import { artworks } from "../../../data/artworks";

type ArtworkPageProps = {
  params: Promise<{ artworkId: string }>;
};

export function generateStaticParams() {
  return artworks.map((artwork) => ({ artworkId: artwork.id }));
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { artworkId } = await params;
  const artwork = artworks.find((item) => item.id === artworkId);

  if (!artwork) notFound();

  const isCommission = artwork.collection.trim().toLowerCase() === "commissions";

  return (
    <article
      className={css({
        position: "relative",
        left: "50%",
        width: "100vw",
        transform: "translateX(-50%)",
        backgroundColor: "#FFFFFF",
      })}
    >
      <div
        className={css({
          padding: { base: "104px 6% 16px", md: "112px 6% 16px" },
        })}
      >
        <Link
          href="/gallery"
          className={css({
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#2D4620",
            fontSize: "14px",
            textDecoration: "none",
            _hover: { color: "#91475B" },
          })}
        >
          <span aria-hidden="true">←</span> Back to gallery
        </Link>
      </div>

      <div
        style={{ aspectRatio: artwork.aspectRatio }}
        className={css({
          position: "relative",
          width: "100%",
          backgroundColor: "#F2F0EB",
        })}
      >
        <ArtworkImage artwork={artwork} mode="contain" sizes="100vw" priority />
      </div>

      <div
        className={css({
          width: "100%",
          maxWidth: "784px",
          boxSizing: "border-box",
          margin: "0 auto",
          padding: { base: "28px 24px 48px", md: "40px 32px 64px" },
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        })}
      >
        <h1
          className={css({
            margin: 0,
            color: "#2D4620",
            fontSize: "clamp(28px, 7vw, 40px)",
            fontWeight: "500",
            lineHeight: "1.2",
          })}
        >
          {artwork.title}
        </h1>

        <p
          className={css({
            margin: 0,
            color: "#91475B",
            fontSize: "14px",
            lineHeight: "1.5",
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
            margin: 0,
            color: "#73764F",
            fontSize: "16px",
            lineHeight: "1.7",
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
              fontSize: "15px",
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
    </article>
  );
}
