
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { css } from "../../styled-system/css";
import { artworks } from "../data/artworks";

const navigation = [
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Commissions", href: "/commissions" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isSubscribe = pathname === "/subscribe";
  const knownPages = [
    "/",
    "/gallery",
    "/about",
    "/commissions",
    "/contact",
    "/privacy-policy",
    "/subscribe",
  ];
  const isArtworkPage = artworks.some(
    (artwork) => pathname === `/artwork/${artwork.id}`,
  );
  const isNotFound = !knownPages.includes(pathname) && !isArtworkPage;
  const isLightHeader = isHome || isSubscribe || isNotFound;

  const mainColor = isLightHeader ? "#FFFFFF" : "#91475B";
  const hoverColor = "#B89291";

  return (
    <header
      className={css({
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 100,
        width: "100%",
        padding: "6px 2%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "transparent",
        boxSizing: "border-box",
      })}
    >
      <Link
        href="/"
        className={css({
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
        })}
      >
        <Image
          src="/images/logo.png"
          alt="Tina Kiprey"
          width={60}
          height={70}
          priority
          style={{
            width: "auto",
            height: "80px",
            objectFit: "contain",
            filter: isHome
              ? "none"
              : isLightHeader
                ? "brightness(0) invert(1)"
                : "brightness(0) saturate(100%) invert(30%) sepia(17%) saturate(1600%) hue-rotate(286deg) brightness(88%) contrast(88%)",
            transition: "filter 0.2s ease",
          }}
        />
      </Link>

      <nav
        className={css({
          display: "flex",
          alignItems: "center",
          gap: "32px",
        })}
      >
{navigation.map((item) => (
  <Link
    key={item.href}
    href={item.href}
    className={css({
      fontSize: "11px",
      fontWeight: "500",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      textDecoration: "none",
      transition: "color 0.2s ease",
    })}
    style={{ color: mainColor }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = hoverColor;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = mainColor;
    }}
  >
    {item.label}
  </Link>
))}
      </nav>
    </header>
  );
}
