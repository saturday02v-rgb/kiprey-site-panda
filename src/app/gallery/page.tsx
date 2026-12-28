import { Caveat } from "next/font/google";
import Image from "next/image";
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

export default function Gallery() {
  return (
    <main
      className={css({
        backgroundColor: "#FFFFFF",
        padding: { base: "70px 6% 0", lg: "120px 8% 0" },
      })}
    >
      <div className={css({ maxWidth: "1320px", margin: "0 auto" })}>
        <h1
          className={css({
            margin: 0,
            marginBottom: { base: "28px", lg: "36px" },
          })}
        >
          <span className={titleStyle}>Gallery</span>
        </h1>

        <div
          className={css({
            position: "relative",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100vw",
            height: { base: "280px", md: "clamp(360px, 36vw, 520px)" },
            overflow: "hidden",
            marginBottom: { base: "36px", lg: "48px" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          })}
        >
          <Image
            src="/images/hero-cat2.GPG.jpeg"
            alt="Watching the Garden painting"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 26%" }}
          />
        </div>

        <GalleryCollection />
      </div>
    </main>
  );
}
