
import { Caveat } from "next/font/google";
import { css } from "../../../styled-system/css";
import ContactForm from "../../components/ContactForm";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
});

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

export default function Contact() {
  return (
    <section
      className={css({
        backgroundColor: "#FFFFFF",
        padding: {
          base: "70px 6%",
          lg: "120px 8%",
        },
      })}
    >
      <div
        className={css({
          maxWidth: "1320px",
          margin: "0 auto",
        })}
      >
        <div
          className={css({
            display: "flex",
            alignItems: "center",
            gap: "24px",
            width: "100%",
            marginBottom: "28px",
          })}
        >
          <p className={eyebrowStyle}>04 / Get in touch</p>
          <div className={dividerStyle} />
        </div>

        <h1
          className={css({
            margin: 0,
            marginBottom: {
              base: "36px",
              lg: "55px",
            },
          })}
        >
          <span className={titleStyle}>Let's talk!</span>
        </h1>

        <div
          className={css({
            maxWidth: "650px",
            marginBottom: "55px",
          })}
        >
          <p
            className={css({
              fontSize: "16px",
              lineHeight: "1.5",
              color: "#414141",
              margin: 0,
            })}
          >
            Have a question, an idea, or interested in one of my paintings?
            I'd love to hear from you. Feel free to drop me a message.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
