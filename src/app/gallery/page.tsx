import { Caveat } from "next/font/google";
import { css } from "../../../styled-system/css";
import GalleryCollection from "../../components/GalleryCollection";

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

export default function Gallery() {
  return (
    <main
      className={css({
        backgroundColor: "#FFFFFF",
        padding: { base: "70px 6%", lg: "120px 8%" },
      })}
    >
      <div className={css({ maxWidth: "1320px", margin: "0 auto" })}>
        <div
          className={css({
            display: "flex",
            alignItems: "center",
            gap: "24px",
            width: "100%",
            marginBottom: "28px",
          })}
        >
          <p className={eyebrowStyle}>02 / The collection</p>
          <div className={dividerStyle} />
        </div>

        <h1
          className={css({
            margin: 0,
            marginBottom: { base: "42px", lg: "60px" },
          })}
        >
          <span className={titleStyle}>Gallery</span>
        </h1>

        <GalleryCollection />
      </div>
    </main>
  );
}
