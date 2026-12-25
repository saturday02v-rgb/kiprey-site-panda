
"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { css } from "../../styled-system/css";
import ContactForm from "./ContactForm";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
  subject?: string;
  message?: string;
};

export default function ContactModal({
  isOpen,
  onClose,
  subject,
  message,
}: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      data-contact-modal="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className={css({
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        width: "100vw",
        height: "100dvh",
        padding: "24px",
        backgroundColor: "rgba(0, 0, 0, 0.55)",
      })}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className={css({
          position: "relative",
          width: "100%",
          maxWidth: "760px",
          maxHeight: "calc(100dvh - 48px)",
          overflowY: "auto",
          boxSizing: "border-box",
          padding: {
            base: "48px 24px 32px",
            md: "56px 48px 44px",
          },
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          boxShadow: "0 12px 50px rgba(0, 0, 0, 0.2)",
        })}
      >
<button
  type="button"
  onClick={onClose}
  aria-label="Close contact form"
  style={{
    position: "absolute",
    top: "20px",
    right: "24px",
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    background: "transparent",
    color: "#2D4620",
    fontSize: "30px",
    fontWeight: 300,
    cursor: "pointer",
    lineHeight: 1,
    zIndex: 2,
  }}
  onMouseEnter={(event) => {
    event.currentTarget.style.color = "#91475B";
  }}
  onMouseLeave={(event) => {
    event.currentTarget.style.color = "#2D4620";
  }}
>
  ×
</button>

        <h2
          id="contact-modal-title"
          className={css({
            fontSize: "32px",
            fontWeight: "400",
            color: "#91475B",
            margin: "0 0 32px",
          })}
        >
          Let's talk!
        </h2>

        <ContactForm subject={subject} message={message} />
      </div>
    </div>,
    document.body,
  );
}
