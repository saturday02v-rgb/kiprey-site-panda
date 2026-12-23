import Image from "next/image";
import { Caveat } from "next/font/google";
import { css } from "../../../styled-system/css";
import ContactButton from "../../components/ContactButton";
import CommissionWorks from "../../components/CommissionWorks";

const caveat = Caveat({ subsets: ["latin"], weight: ["400"] });

const titleStyle = `${caveat.className} ${css({
  fontSize: "clamp(40px, 8vw, 60px)",
  fontWeight: "400",
  lineHeight: "0.9",
  color: "#91475B",
  margin: 0,
})}`;

const eyebrowStyle = css({
  fontSize: "11px",
  fontWeight: "600",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#73764F",
  margin: 0,
  whiteSpace: "nowrap",
});

const dividerStyle = css({
  flex: "1",
  minWidth: "20px",
  height: "1px",
  backgroundColor: "#2D4620",
  opacity: 0.7,
});

const paragraphStyle = css({
  fontSize: "16px",
  lineHeight: "1.65",
  color: "#414141",
  margin: "0 0 18px",
});

const subheadingStyle = css({
  color: "#2D4620",
  fontSize: "16px",
  fontWeight: "600",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  margin: "30px 0 12px",
});

export default function Commissions() {
  return (
    <main
      className={css({
        backgroundColor: "#FFFFFF",
        padding: { base: "70px 6%", lg: "120px 8%" },
      })}
    >
      <div className={css({ maxWidth: "1320px", margin: "0 auto" })}>
        <section className={css({ marginBottom: { base: "90px", lg: "120px" } })}>
          <div
            className={css({
              display: "flex",
              alignItems: "center",
              gap: "24px",
              width: "100%",
              marginBottom: "28px",
            })}
          >
            <p className={eyebrowStyle}>03 / Made for you</p>
            <div className={dividerStyle} />
          </div>

          <h1 className={css({ margin: 0, marginBottom: { base: "36px", lg: "55px" } })}>
            <span className={titleStyle}>Commissions</span>
          </h1>

          <div
            className={css({
              display: "grid",
              gridTemplateColumns: { base: "1fr", lg: "0.9fr 1.1fr" },
              gap: { base: "36px", lg: "64px" },
              alignItems: "start",
            })}
          >
            <div
              className={css({
                position: "relative",
                width: "100%",
                maxWidth: { base: "420px", lg: "none" },
                aspectRatio: "4 / 5",
                overflow: "hidden",
                borderRadius: "3px",
                backgroundColor: "#F2F0EB",
              })}
            >
              <Image
                src="/images/Commission_Toepie.jpg"
                alt="Toepie, a commissioned animal portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className={css({ maxWidth: "700px" })}>
              <p className={paragraphStyle}>
                I create custom animal portraits and landscapes in oil. Each
                painting is made especially for you, with care and attention to
                the details that make your reference meaningful.
              </p>

              <h2 className={subheadingStyle}>How it works</h2>
              <p className={paragraphStyle}>
                Send me your photos and we will choose a reference together and
                discuss the details. I will paint your artwork and send you a
                preview for approval; we can make adjustments if needed. The
                finished painting then needs about two weeks to dry. After that,
                you can collect it or I can arrange delivery.
              </p>

              <h2 className={subheadingStyle}>Prices</h2>
              <ul
                className={css({
                  color: "#414141",
                  fontSize: "16px",
                  lineHeight: "1.65",
                  paddingLeft: "22px",
                  margin: "0 0 18px",
                  "& li": { marginBottom: "8px" },
                })}
              >
                <li>
                  <strong>24 × 30 cm canvas:</strong> €150 for one animal, plus
                  €40 for each additional animal.
                </li>
                <li>
                  <strong>40 × 40 cm canvas:</strong> €230.
                </li>
              </ul>
              <p className={paragraphStyle}>
                Other sizes are possible, so feel free to ask. Landscape prices
                may be lower and depend on the reference; we will discuss them
                individually.
              </p>
              <ContactButton />
            </div>
          </div>
        </section>

        <CommissionWorks />
      </div>
    </main>
  );
}
