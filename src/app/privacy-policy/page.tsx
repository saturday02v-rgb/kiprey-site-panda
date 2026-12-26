import { Caveat } from "next/font/google";
import type { Metadata } from "next";
import { css } from "../../../styled-system/css";

const caveat = Caveat({ subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: "Privacy Policy | Tina Kiprey",
  description: "Privacy policy for Kiprey Art Studio.",
};

const titleStyle = `${caveat.className} ${css({
  display: "block",
  fontSize: "clamp(40px, 8vw, 60px)",
  fontWeight: "400",
  lineHeight: "0.9",
  color: "#91475B",
  margin: 0,
})}`;

const sectionStyle = css({ marginBottom: "32px" });
const headingStyle = css({
  color: "#2D4620",
  fontSize: { base: "20px", sm: "22px" },
  fontWeight: "600",
  margin: "0 0 12px",
});
const paragraphStyle = css({
  color: "#414141",
  fontSize: "16px",
  lineHeight: "1.7",
  margin: "0 0 14px",
});
const listStyle = css({
  color: "#414141",
  fontSize: "16px",
  lineHeight: "1.7",
  margin: "0 0 14px",
  paddingLeft: "24px",
});

export default function PrivacyPolicy() {
  return (
    <main
      className={css({
        backgroundColor: "#FFFFFF",
        padding: { base: "100px 6% 64px", lg: "140px 8% 80px" },
      })}
    >
      <article className={css({ maxWidth: "960px", margin: "0 auto" })}>
        <h1 className={css({ margin: "0 0 18px" })}>
          <span className={titleStyle}>Privacy Policy</span>
        </h1>
        <p
          className={css({
            color: "#73764F",
            fontSize: "14px",
            margin: "0 0 36px",
          })}
        >
          <strong>Last updated: 26 December 2026</strong>
        </p>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>1. Who We Are</h2>
          <p className={paragraphStyle}>
            Kiprey Art Studio is an independent art studio, based in the Netherlands.
          </p>
          <p className={paragraphStyle}>
            If you have any questions about how your personal data is handled,
            you can contact us at:
          </p>
          <p className={paragraphStyle}>
            Email: v.kiprey@gmail.com
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>2. What Information We Collect</h2>
          <p className={paragraphStyle}>
            When you subscribe to our newsletter, we collect your email address.
          </p>
          <p className={paragraphStyle}>
            We only collect the information necessary to keep in touch with you.
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>3. How We Use Your Information</h2>
          <p className={paragraphStyle}>
            We use your email address to send occasional emails about:
          </p>
          <ul className={listStyle}>
            <li>New paintings and artworks.</li>
            <li>Upcoming exhibitions and art markets.</li>
            <li>Creative projects and studio updates.</li>
            <li>Special offers, promotions and discounts.</li>
          </ul>
          <p className={paragraphStyle}>
            We will only send you marketing emails if you have actively
            subscribed to our mailing list.
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>4. How We Store Your Information</h2>
          <p className={paragraphStyle}>
            We use <strong>MailerLite</strong> to manage our mailing list and
            send newsletters.
          </p>
          <p className={paragraphStyle}>
            MailerLite processes your personal information on our behalf and
            provides tools to manage subscriptions and email communications.
          </p>
          <p className={paragraphStyle}>
            You can read more about how MailerLite handles personal data in
            their{" "}
            <a
              href="https://www.mailerlite.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className={css({ color: "#91475B", textDecoration: "underline" })}
            >
              Privacy Policy
            </a>
            .
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>5. How Long We Keep Your Information</h2>
          <p className={paragraphStyle}>
            We keep your email address for as long as you remain subscribed to
            our newsletter.
          </p>
          <p className={paragraphStyle}>
            If you unsubscribe, your email address will be removed from our
            active mailing list. Some information may be retained where
            necessary to maintain an unsubscribe record or comply with legal
            obligations.
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>6. Your Rights</h2>
          <p className={paragraphStyle}>
            Under the General Data Protection Regulation (GDPR), you have the
            right to:
          </p>
          <ul className={listStyle}>
            <li>Request access to your personal information.</li>
            <li>Ask us to correct inaccurate information.</li>
            <li>Request deletion of your personal information.</li>
            <li>Withdraw your consent at any time.</li>
            <li>Object to certain types of data processing.</li>
            <li>
              Lodge a complaint with the Dutch Data Protection Authority
              (Autoriteit Persoonsgegevens).
            </li>
          </ul>
          <p className={paragraphStyle}>
            You can unsubscribe at any time by clicking the unsubscribe link at
            the bottom of our emails.
          </p>
          <p className={paragraphStyle}>
            For any other privacy-related requests, please contact us at v.kiprey@gmail.com.
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>7. Data Protection</h2>
          <p className={paragraphStyle}>
            We take reasonable steps to protect your personal information and
            work with third-party service providers that support secure data
            processing.
          </p>
          <p className={paragraphStyle}>
            We do not sell your personal information or use newsletter
            subscriber information for personalised online advertising.
          </p>
        </section>

        <section className={sectionStyle}>
          <h2 className={headingStyle}>8. Changes to This Policy</h2>
          <p className={paragraphStyle}>
            We may update this Privacy Policy from time to time. Any changes
            will be published on this page.
          </p>
          <p className={paragraphStyle}>
            If you have any questions, please get in touch.
          </p>
          <p
            className={css({
              color: "#414141",
              fontSize: "16px",
              lineHeight: "1.7",
              margin: "24px 0 0",
            })}
          >
            <strong>Kiprey Art Studio</strong>
            <br />
            The Netherlands
            <br />
            v.kiprey@gmail.com
          </p>
        </section>
      </article>
    </main>
  );
}
