
"use client";

import { useState } from "react";
import { css } from "../../styled-system/css";
import ContactModal from "./ContactModal";

type ContactButtonProps = {
  label?: string;
  subject?: string;
  message?: string;
};

export default function ContactButton({
  label = "Contact me",
  subject,
  message,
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
          width: { base: "100%", sm: "240px" },
          height: "68px",
          boxSizing: "border-box",
          backgroundImage:
            "linear-gradient(rgba(45, 70, 32, 0.30), rgba(45, 70, 32, 0.30)), url('/images/button-background.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          border: "0px solid #2D4620",
          borderRadius: "3px",
          color: "#FFFFFF",
          fontSize: "13px",
          fontWeight: "500",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: "pointer",
          transition: "all 0.25s ease",
          _hover: {
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.35)), url('/images/button-background.webp')",
          },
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
