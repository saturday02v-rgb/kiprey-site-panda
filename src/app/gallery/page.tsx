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
          <div
            className={css({
              position: "absolute",
              top: "50%",
              left: "auto",
              right: "114px",
              transform: "translateY(-50%)",
              zIndex: 1,
              width: { base: "calc(50% - 24px)", sm: "min(36%, 380px)" },
              height: { base: "220px", sm: "250px" },
              boxSizing: "border-box",
              padding: { base: "16px 18px", sm: "24px 32px" },
              borderRadius: "4px",
              backgroundColor: "rgba(255, 255, 255, 0.84)",
              color: "#111111",
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              fontSize: { base: "13px", sm: "16px", lg: "18px" },
              lineHeight: "1.6",
            })}
          >
            Explore oil paintings from across my collections. If you’re
            interested in an available piece, click the artwork to view its
            details and contact me through the enquiry form.
          </div>
        </div>

        <GalleryCollection />
      </div>
    </main>
  );
}
