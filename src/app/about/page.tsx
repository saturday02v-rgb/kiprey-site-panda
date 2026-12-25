
import Image from "next/image";
import { Caveat, Quicksand } from "next/font/google";
import { css } from "../../../styled-system/css";
import Link from "next/link";
import ContactButton from "../../components/ContactButton";

const caveat = Caveat({
  subsets: ["latin"],
  weight: "400",
});
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: "500",
});

const titleStyle = `${caveat.className} ${css({
  fontSize: "clamp(40px, 8vw, 60px)",
  fontWeight: "400",
  lineHeight: "0.9",
  color: "#91475B",
  margin: 0,
})}`;

const paragraphStyle = `${quicksand.className} ${css({
  fontSize: "18px",
  lineHeight: "1.5",
  color: "#414141",
  margin: "0 0 22px",
  textAlign: "center",
})}`;

const imageStyle = css({
  position: "relative",
  overflow: "hidden",
  borderRadius: "3px",
  backgroundColor: "#F2F0EB",
});

export default function About() {
  return (
    <main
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
        {/* ABOUT ME */}
        <section
          className={css({
            marginBottom: {
              base: "110px",
              lg: "80px",
            },
          })}
        >
          <h1
            className={css({
              ...css.raw({}),
              margin: 0,
              marginBottom: {
                base: "36px",
                lg: "55px",
              },
            })}
          >
            <span className={titleStyle}>About me</span>
          </h1>

          <div
            className={css({
              display: "grid",
              width: "100vw",
              position: "relative",
              left: "50%",
              transform: "translateX(-50%)",
              gridTemplateColumns: {
                base: "1fr",
                lg: "minmax(0, min(38vw, 520px)) 1fr",
              },
              gap: {
                base: "36px",
                lg: 0,
              },
              alignItems: "center",
            })}
          >
            {/* Portrait */}
            <div
              className={`${imageStyle} ${css({
                aspectRatio: "4 / 5",
                width: { base: "100vw", lg: "100%" },
                justifySelf: {
                  base: "start",
                  lg: "start",
                },
              })}`}
            >
              <Image
                src="/images/about-me.jpg"
                alt="Tina Kiprey"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Biography */}
            <div
              className={css({
                paddingTop: {
                  base: "0",
                  lg: "0px",
                },
                justifySelf: "center",
                width: { base: "100%", lg: "85%" },
                textAlign: "left",
              })}
            >
              <p className={paragraphStyle}>
                My name is Tina, and I am an artist currently based in the
                Netherlands.
              </p>

              <p className={paragraphStyle}>
                I grew up in Russia, spending every summer at my grandmothers'
                dacha in a small Russian village. Those summers shaped much of
                the way I see the world. I was surrounded by nature and the
                rhythms of rural life: tending to the vegetable garden, gathering
                mushrooms in the forest, swimming in the local river, feeding the
                neighbours' chickens, and watching the everyday adventures of
                village cats.
              </p>

              <p className={paragraphStyle}>
                Even as an adult, I remained deeply attached to that place.
                Eventually, my husband and I built a little house there of our
                own. Life, however, took a different turn, and I moved to the
                Netherlands, where I had to start over and find my place in a
                new country.
              </p>
            </div>
          </div>
        </section>

        {/* CREATIVITY */}
        <section
          className={css({
            position: "relative",
            isolation: "isolate",
            padding: { base: "32px 0", lg: "48px 0" },
            marginBottom: {
              base: "110px",
              lg: "80px",
            },
            _before: {
              content: '""',
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
              backgroundColor: "#F2F0EB",
              zIndex: -1,
            },
          })}
        >
          <h2
            className={css({
              textAlign: "right",
              margin: 0,
              marginBottom: {
                base: "36px",
                lg: "55px",
              },
            })}
          >
            <span className={titleStyle}>Creativity</span>
          </h2>

          <div
            className={css({
              display: "grid",
              width: "100vw",
              position: "relative",
              left: "50%",
              transform: "translateX(-50%)",
              gridTemplateColumns: {
                base: "1fr",
                lg: "1fr minmax(0, min(38vw, 520px))",
              },
              gap: {
                base: "36px",
                lg: 0,
              },
              alignItems: "center",
            })}
          >
            <div
              className={css({
                paddingTop: {
                  base: "0",
                  lg: "0px",
                },
                justifySelf: "center",
                width: { base: "100%", lg: "85%" },
                textAlign: "left",
              })}
            >
              <p className={paragraphStyle}>
                Creativity has always been a big part of who I am, but for a
                long time, I never considered painting as a possible profession.
                I worked in IT, while quietly holding on to a dream of one day
                being able to spend my days creating.
              </p>

              <p className={paragraphStyle}>
                In 2026, after reaching a point of professional and emotional
                exhaustion, I decided to take a step back from my career and give
                myself the time and space to focus on my well-being and creative
                pursuits.
              </p>

              <p className={`${paragraphStyle} ${css({
  marginBottom: 0,
})}`}>
                Since then, I have been dedicating myself to painting and
                building my small art business, exploring new ideas, developing
                my artistic voice, and finding my own way of sharing my work with
                the world.
              </p>
            </div>

            {/* Artwork */}
            <div
              className={`${imageStyle} ${css({
                aspectRatio: "4 / 5",
                width: { base: "100vw", lg: "100%" },
                justifySelf: {
                  base: "end",
                  lg: "end",
                },
              })}`}
            >
              <Image
                src="/images/hero-cat2.JPG"
                alt="A cat among garden plants — painting by Tina Kiprey"
                fill
                sizes="(max-width: 300px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>

        {/* MY ART */}
        <section>
          <h2
            className={css({
              margin: 0,
              marginBottom: {
                base: "36px",
                lg: "55px",
              },
            })}
          >
            <span className={titleStyle}>My art</span>
          </h2>

          <div
            className={css({
              display: "grid",
              width: "100vw",
              position: "relative",
              left: "50%",
              transform: "translateX(-50%)",
              gridTemplateColumns: {
                base: "1fr",
                lg: "minmax(0, min(38vw, 520px)) 1fr",
              },
              gap: {
                base: "36px",
                lg: 0,
              },
              alignItems: "center",
            })}
          >
            <div
              className={`${imageStyle} ${css({
                aspectRatio: "4 / 5",
                width: { base: "100vw", lg: "100%" },
                justifySelf: {
                  base: "start",
                  lg: "start",
                },
              })}`}
            >
              <Image
                src="/images/girl-with-flowers.jpeg"
                alt="Girl with Flowers — oil painting by Tina Kiprey"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div
              className={css({
                paddingTop: {
                  base: "0",
                  lg: "0px",
                },
                justifySelf: "center",
                width: { base: "100%", lg: "85%" },
                textAlign: "left",
              })}
            >
              <p className={paragraphStyle}>
                My paintings are often bright, colourful, and full of life.
                The world can be grey enough as it is, and I want to bring a
                little more colour into it.
              </p>

              <p className={paragraphStyle}>
                I frequently find inspiration in nature and animals, but I am
                increasingly drawn to nostalgic imagery and the emotional
                landscapes of memory. I am fascinated by contrasts: beauty in
                ordinary or unappealing surroundings, innocence against the
                backdrop of a harsh reality, and warmth in places that might
                otherwise seem unremarkable.
              </p>

              <p className={paragraphStyle}>
                Through my work, I want to evoke the comforting feeling of
                childhood memories, bring a little more warmth and colour into
                everyday life, and create moments of connection with something
                familiar yet perhaps long forgotten.
              </p>

              <p className={`${paragraphStyle} ${css({
  marginBottom: 0,
})}`}>
                At the same time, I don't want to turn away from the darker side
                of the world. I believe beauty and harshness, tenderness and
                discomfort, can coexist — and that sometimes their contrast is
                what makes a subject truly meaningful.
              </p>
            </div>
          </div>
        </section>
        
      </div>

<section
  className={css({
    alignItems: "center",
    justifyContent: "space-between",
    gap: "36px",
    width: "100%",
    marginTop: "70px",
    marginBottom: "0px",
  })}
>

  <div
    className={css({
      display: "flex",
      flexDirection: { base: "column", sm: "row" },
      gap: "18px",
      alignItems: "center",
      justifyContent: "center",
      width: { base: "100%", sm: "auto" },
    })}
  >
<ContactButton label="Contact me" />

    <Link
      href="/cv.pdf"
      target="_blank"
      className={css({
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: { base: "100%", sm: "240px" },
        height: "68px",
        boxSizing: "border-box",
        background: "#FFFFFF",
        border: "1px solid #91475B",
        borderRadius: "3px",
        color: "#91475B",
        fontSize: "13px",
        fontWeight: "500",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        textDecoration: "none",
        transition: "all 0.25s ease",
        _hover: {
          background: "#91475B",
          color: "#FFFFFF",
        },
      })}
    >
      Download CV
    </Link>
  </div>
</section>

    </main>
  );
}
