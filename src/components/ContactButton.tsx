
"use client";

import { useState } from "react";
import { css } from "../../styled-system/css";
import ContactModal from "./ContactModal";
import { ctaButtonStyle } from "./ctaButtonStyle";

type ContactButtonProps = {
  label?: string;
  subject?: string;
  message?: string;
  variant?: "image" | "light-outline";
};

export default function ContactButton({
  label = "Contact me",
  subject,
  message,
  variant = "image",
}: ContactButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={css({
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...ctaButtonStyle,
          ...(variant === "light-outline"
            ? {
                backgroundColor: "transparent",
                border: "1px solid #FFFFFF",
                color: "#FFFFFF",
                _hover: {
                  backgroundColor: "#B89291",
                  borderColor: "#B89291",
                  color: "#2D4620",
                },
              }
            : {
                backgroundImage:
                  "linear-gradient(rgba(45, 70, 32, 0.30), rgba(45, 70, 32, 0.30)), url('/images/button-background.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "0px solid #2D4620",
                color: "#FFFFFF",
                _hover: {
                  backgroundImage:
                    "linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.35)), url('/images/button-background.webp')",
                },
              }),
          fontSize: "13px",
          fontWeight: "500",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: "pointer",
          transition: "all 0.25s ease",
        })}
      >
        {label}
      </button>

      <ContactModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subject={subject}
        message={message}
      />
    </>
  );
}
