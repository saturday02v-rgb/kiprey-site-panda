"use client";

import { useEffect } from "react";
import Script from "next/script";
import { Caveat } from "next/font/google";
import styles from "./NewsletterSignup.module.css";

const caveat = Caveat({
  variable: "--font-newsletter-caveat",
  subsets: ["latin"],
  weight: "400",
});

declare global {
  interface Window {
    ml_webform_success_50377303?: () => void;
  }
}

const subscribeUrl =
  "https://assets.mailerlite.com/jsonp/2887985/forms/207926028535858249/subscribe";
const trackingUrl =
  "https://assets.mailerlite.com/jsonp/2887985/forms/207926028535858249/takel";

type NewsletterSignupProps = {
  tone?: "beige" | "white";
  layout?: "standard" | "hero";
};

export default function NewsletterSignup({
  tone = "beige",
  layout = "standard",
}: NewsletterSignupProps) {
  useEffect(() => {
    const showSuccessMessage = () => {
      const form = document.querySelector<HTMLElement>(
        "#mlb2-50377303 .row-form",
      );
      const success = document.querySelector<HTMLElement>(
        "#mlb2-50377303 .row-success",
      );

      if (form) form.style.display = "none";
      if (success) success.style.display = "block";
    };

    window.ml_webform_success_50377303 = showSuccessMessage;
    void fetch(trackingUrl).catch(() => undefined);

    return () => {
      if (window.ml_webform_success_50377303 === showSuccessMessage) {
        delete window.ml_webform_success_50377303;
      }
    };
  }, []);

  return (
    <section
      className={`${styles.section} ${tone === "white" ? styles.white : ""} ${layout === "hero" ? styles.hero : ""}`}
      aria-labelledby="newsletter-title"
    >
      <div
        id="mlb2-50377303"
        className={`${styles.mailerLite} ml-form-embedContainer ml-subscribe-form ml-subscribe-form-50377303`}
      >
        <div className="ml-form-align-center">
          <div className="ml-form-embedWrapper embedForm">
            <div className="ml-form-embedBody ml-form-embedBodyDefault row-form">
              <div className="ml-form-embedContent">
                <h2
                  id="newsletter-title"
                  className={layout === "hero" ? caveat.variable : undefined}
                >
                  Kiprey Art Studio Newsletter
                </h2>
                <p>
                  Be the first to get information about my events and new art
                  collections.
                </p>
              </div>

              <form
                className="ml-block-form"
                action={subscribeUrl}
                data-code=""
                method="post"
                target="_blank"
              >
                <div className="ml-form-formContent">
                  <div className="ml-form-fieldRow ml-last-item">
                    <div className="ml-field-group ml-field-email ml-validate-email ml-validate-required">
                      <label className={styles.emailLabel} htmlFor="newsletter-email">
                        Email address
                      </label>
                      <input
                        id="newsletter-email"
                        aria-label="email"
                        aria-required="true"
                        required
                        type="email"
                        className="form-control"
                        name="fields[email]"
                        placeholder="Email"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                </div>

                <div className="ml-form-embedPermissions">
                  <div className="ml-form-embedPermissionsContent default privacy-policy">
                    <p>
                      You can unsubscribe anytime. For more details, review our{" "}
                      <a href="/privacy-policy">Privacy Policy</a>.
                    </p>
                  </div>
                </div>

                <input type="hidden" name="ml-submit" value="1" />
                <div className="ml-form-embedSubmit">
                  <button type="submit" className="primary">
                    Subscribe
                  </button>
                  <button
                    disabled
                    style={{ display: "none" }}
                    type="button"
                    className="loading"
                  >
                    <span className="ml-form-embedSubmitLoad" />
                    <span className="sr-only">Loading...</span>
                  </button>
                </div>
                <input type="hidden" name="anticsrf" value="true" />
              </form>
            </div>

            <div
              className="ml-form-successBody row-success"
              style={{ display: "none" }}
            >
              <div className="ml-form-successContent">
                <h2 className={layout === "hero" ? caveat.variable : undefined}>
                  Thank you!
                </h2>
                <p>You have successfully joined our subscriber list.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Script
        src="https://groot.mailerlite.com/js/w/webforms.min.js?v6332a7a4d14b62ac7a934a2e54b967a2"
        strategy="afterInteractive"
      />
    </section>
  );
}
