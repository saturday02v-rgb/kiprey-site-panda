
"use client";

import { useState, type FormEvent } from "react";
import { css } from "../../styled-system/css";

export default function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mzegayba", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputStyle = css({
    width: "100%",
    boxSizing: "border-box",
    padding: "16px",
    border: "1px solid #D8D8D0",
    borderRadius: "3px",
    background: "#FFFFFF",
    color: "#333333",
    fontSize: "15px",
    outline: "none",
    textTransform: "none",
    letterSpacing: "normal",
    _focus: {
      borderColor: "#73764F",
    },
    _placeholder: {
      color: "#A5A59C",
    },
  });

  const labelStyle = css({
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    color: "#2D4620",
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  });

  return (
    <form
      onSubmit={handleSubmit}
      className={css({
        width: "100%",
        maxWidth: "760px",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
      })}
    >
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: {
            base: "1fr",
            md: "1fr 1fr",
          },
          gap: "24px",
        })}
      >
        <label className={labelStyle}>
          Name
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className={inputStyle}
          />
        </label>

        <label className={labelStyle}>
          Email
          <input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            className={inputStyle}
          />
        </label>
      </div>

      <label className={labelStyle}>
        Subject
        <input
          type="text"
          name="subject"
          placeholder="What is your message about?"
          className={inputStyle}
        />
      </label>

      <label className={labelStyle}>
        Message
        <textarea
          name="message"
          required
          rows={7}
          placeholder="Tell me a little more..."
          className={css({
            width: "100%",
            boxSizing: "border-box",
            padding: "16px",
            border: "1px solid #D8D8D0",
            borderRadius: "3px",
            background: "#FFFFFF",
            color: "#333333",
            fontSize: "15px",
            lineHeight: 1.6,
            outline: "none",
            resize: "vertical",
            textTransform: "none",
            letterSpacing: "normal",
            _focus: {
              borderColor: "#73764F",
            },
            _placeholder: {
              color: "#A5A59C",
            },
          })}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className={css({
          alignSelf: "flex-start",
          width: { base: "100%", sm: "240px" },
          height: "68px",
          boxSizing: "border-box",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "none",
          borderRadius: "3px",
          backgroundImage:
            "linear-gradient(rgba(45, 70, 32, 0.30), rgba(45, 70, 32, 0.30)), url('/images/button-background.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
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
          _disabled: {
            opacity: 0.6,
            cursor: "not-allowed",
          },
        })}
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {status === "success" && (
        <p
          role="status"
          className={css({
            color: "#2D4620",
            fontSize: "15px",
            margin: 0,
          })}
        >
          Thank you for your message! I'll get back to you soon.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className={css({
            color: "#91475B",
            fontSize: "15px",
            margin: 0,
          })}
        >
          Something went wrong. Please try again or contact me by email.
        </p>
      )}
    </form>
  );
}
