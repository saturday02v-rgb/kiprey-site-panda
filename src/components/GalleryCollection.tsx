"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ArtworkImage from "./ArtworkImage";
import ArtworkModal from "./ArtworkModal";
import { artworks } from "../data/artworks";
import { css } from "../../styled-system/css";
import NewsletterSignup from "./NewsletterSignup";

const preferredCollections = ["Free Spirit", "Nostalgia", "Wild Animals"];

export default function GalleryCollection() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const nonCommissionWorks = artworks.filter(
    (artwork) => artwork.collection.trim().toLowerCase() !== "commissions",
  );
  const visibleWorks = nonCommissionWorks;
  const remainingCollections = Array.from(
    new Set(nonCommissionWorks.map((artwork) => artwork.collection)),
  ).filter((collection) => !preferredCollections.includes(collection));
  const collectionNames = [...preferredCollections, ...remainingCollections];
  const groups = collectionNames
    .map((collection) => ({
      name: collection,
      works: visibleWorks.filter((artwork) => artwork.collection === collection),
    }))
    .filter((group) => group.works.length > 0);

  const selectedWork =
    selectedIndex === null ? null : visibleWorks[selectedIndex];

  return (
    <>
      {groups.length > 0 ? (
        <div
          className={css({
            display: "flex",
            flexDirection: "column",
            gap: 0,
          })}
        >
          {groups.map((group, groupIndex) => (
            <section
              key={group.name}
              aria-labelledby={`gallery-${group.name.toLowerCase().replace(/\s+/g, "-")}`}
              className={css({
                position: "relative",
                isolation: "isolate",
                padding: { base: "20px 0", lg: "28px 0" },
                ...(groupIndex % 2 === 1
                  ? {
                      _before: {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "100vw",
                        backgroundColor: "#F2F0EB",
                        zIndex: -1,
                      },
                    }
                  : {}),
              })}
            >
              <h2
                id={`gallery-${group.name.toLowerCase().replace(/\s+/g, "-")}`}
                className={css({
                  color: "#2D4620",
                  fontSize: "28px",
                  fontWeight: "400",
                  textAlign: "center",
                  margin: "0 0 32px",
                })}
              >
                {group.name}
              </h2>

              <div
                className={css({
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "12px 8px",
                })}
              >
                {group.works.map((work, groupIndex) => {
                  const index = visibleWorks.findIndex(
                    (visibleWork) => visibleWork.id === work.id,
                  );
                  const isPartialTabletRow =
                    group.works.length % 2 !== 0 &&
                    groupIndex >= group.works.length - 1;
                  const isPartialDesktopRow =
                    group.works.length % 3 !== 0 &&
                    groupIndex >=
                      group.works.length - (group.works.length % 3);

                  return (
                    <article
                      key={work.id}
                      className={css({
                        flex: {
                          base: "0 1 100%",
                          sm: isPartialTabletRow
                            ? "0 1 calc(75% - 6px)"
                            : "0 1 calc((100% - 8px) / 2)",
                          lg: isPartialDesktopRow
                            ? "0 1 calc((100% - 16px) / 2)"
                            : "0 1 calc((100% - 16px) / 3)",
                        },
                      })}
                    >
                      <button
                        type="button"
                          onClick={() => {
                            if (window.matchMedia("(max-width: 767px)").matches) {
                              router.push(`/artwork/${work.id}`);
                              return;
                            }

                            setSelectedIndex(index);
                          }}
                        aria-label={`View ${work.title}`}
                        className={css({
                          position: "relative",
                          display: "block",
                          width: "100%",
                          aspectRatio: "3 / 4",
                          overflow: "hidden",
                          backgroundColor: "#F2F2F2",
                          border: "none",
                          borderRadius: "4px",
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
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <p
          className={css({
            color: "#73764F",
            fontSize: "16px",
            lineHeight: "1.6",
          })}
        >
          There are no available paintings in the gallery at the moment.
        </p>
      )}

      <NewsletterSignup
        tone={groups.length > 0 && (groups.length - 1) % 2 === 1 ? "white" : "beige"}
      />

      <ArtworkModal
        artwork={selectedWork}
        onClose={() => setSelectedIndex(null)}
        onPrevious={() =>
          setSelectedIndex((current) =>
            current === null
              ? visibleWorks.length - 1
              : (current - 1 + visibleWorks.length) % visibleWorks.length,
          )
        }
        onNext={() =>
          setSelectedIndex((current) =>
            current === null ? 0 : (current + 1) % visibleWorks.length,
          )
        }
      />
    </>
  );
}
