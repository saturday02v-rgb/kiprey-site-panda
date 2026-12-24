
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { css } from "../../styled-system/css";

type ContactFormProps = {
  subject?: string;
  message?: string;
};

export default function ContactForm({
  subject,
  message,
}: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isOpeningPhotoPicker, setIsOpeningPhotoPicker] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpeningPhotoPicker) return;

    const handleWindowFocus = () => {
      window.setTimeout(() => setIsOpeningPhotoPicker(false), 250);
    };

    window.addEventListener("focus", handleWindowFocus);
    return () => window.removeEventListener("focus", handleWindowFocus);
  }, [isOpeningPhotoPicker]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const photos = formData
      .getAll("photos")
      .filter((entry) => entry instanceof File);

    if (photos.length > 5) {
      setPhotoError("Please select up to 5 photos.");
      return;
    }

    if (photos.some((photo) => photo.size > 25 * 1024 * 1024)) {
      setPhotoError("Each photo must be smaller than 25 MB.");
      return;
    }

    setPhotoError(null);
    setStatus("sending");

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
        setSelectedPhotos([]);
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
      encType="multipart/form-data"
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
          defaultValue={subject}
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
          defaultValue={message}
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

      <div className={labelStyle}>
        Reference photos (optional)
        <input
          ref={photoInputRef}
          type="file"
          name="photos"
          accept="image/*"
          multiple
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? []);
            setIsOpeningPhotoPicker(false);
            setSelectedPhotos(files.map((file) => file.name));
            setPhotoError(
              files.length > 5
                ? "Please select up to 5 photos."
                : files.some((file) => file.size > 25 * 1024 * 1024)
                  ? "Each photo must be smaller than 25 MB."
                  : null,
            );
          }}
          style={{ display: "none" }}
        />
        <button
          type="button"
          onClick={() => {
            setIsOpeningPhotoPicker(true);
            window.setTimeout(() => photoInputRef.current?.click(), 100);
          }}
          className={css({
            alignSelf: "flex-start",
            minWidth: "190px",
            minHeight: "48px",
            padding: "0 20px",
            border: "1px solid #D8D8D0",
            borderRadius: "3px",
            background: "#FFFFFF",
            color: "#414141",
            fontSize: "13px",
            fontWeight: "500",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease",
            _hover: {
              borderColor: "#B89291",
              backgroundColor: "#FBF7F7",
              color: "#B89291",
            },
            _active: {
              backgroundColor: "#F5ECEE",
              transform: "translateY(1px)",
            },
            _focusVisible: {
              outline: "2px solid #B89291",
              outlineOffset: "3px",
            },
          })}
        >
          {isOpeningPhotoPicker ? "Opening photo picker…" : "Choose photos"}
        </button>
        <span
          className={css({
            color: "#73764F",
            fontSize: "12px",
            fontWeight: "400",
            letterSpacing: "normal",
            textTransform: "none",
          })}
        >
          Choose up to 5 images, 25 MB each.
        </span>
        {selectedPhotos.length > 0 && (
          <span
            className={css({
              color: "#414141",
              fontSize: "13px",
              fontWeight: "400",
              letterSpacing: "normal",
              textTransform: "none",
            })}
          >
            Selected: {selectedPhotos.join(", ")}
          </span>
        )}
      </div>

      {photoError && (
        <p
          role="alert"
          className={css({ color: "#91475B", fontSize: "14px", margin: 0 })}
        >
          {photoError}
        </p>
      )}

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
