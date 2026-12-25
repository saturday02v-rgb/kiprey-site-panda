import Link from "next/link";
import type { ReactNode } from "react";
import { css } from "../../styled-system/css";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  target?: string;
};

export default function ActionLink({
  href,
  children,
  variant = "primary",
  target,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={css({
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: { base: "100%", sm: "240px" },
        height: "68px",
        boxSizing: "border-box",
        padding: "0 24px",
        borderRadius: "9999px",
        fontSize: "13px",
        fontWeight: "500",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        textDecoration: "none",
        transition: "all 0.25s ease",
        ...(variant === "primary"
          ? {
              marginTop: "8px",
              border: "none",
              backgroundColor: "#2D4620",
              color: "#FFFFFF",
              _hover: {
                backgroundColor: "#B89291",
                color: "#2D4620",
              },
            }
          : {
              border: "1px solid #91475B",
              backgroundColor: "#FFFFFF",
              color: "#91475B",
              _hover: {
                backgroundColor: "#91475B",
                color: "#FFFFFF",
              },
            }),
      })}
    >
      {children}
    </Link>
  );
}
