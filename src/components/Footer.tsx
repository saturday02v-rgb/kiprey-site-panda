
import { css } from "../../styled-system/css";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/tinakiprey/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
  },
  {
    label: "Email",
    href: "mailto:YOUR_EMAIL@example.com",
  },
];

export default function Footer() {
  return (
    <footer
      className={css({
        background: "#2e4621",
        color: "#fcfcfc",
        padding: "32px 6% 24px",
      })}
    >
      <nav
        className={css({
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "36px",
          marginBottom: "28px",
        })}
      >
        {socialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.label === "Email" ? undefined : "_blank"}
            rel={item.label === "Email" ? undefined : "noopener noreferrer"}
            className={css({
              fontSize: "12px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#f5f0e8",
              textDecoration: "none",
              transition: "color 0.2s ease",
              _hover: {
                color: "#e3ccd5",
              },
            })}
          >
            {item.label} ↗
          </a>
        ))}
      </nav>

      <div
        className={css({
          borderTop: "0.5px solid #637556",
          paddingTop: "20px",
          textAlign: "center",
        })}
      >
        <p
          className={css({
            fontSize: "11px",
            color: "#fcfcfc",
          })}
        >
          © 2026 Tina Kiprey. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
