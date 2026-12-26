/*import { css } from "../../styled-system/css";

export default function Home() {
  return (
    <main
      className={css({
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fcfcfc",
        color: "#3b4d2d",
        fontSize: "40px",
        letterSpacing: "0.12em",
        fontWeight: "regular",
      })}
    >
      Hello, Kiprey Art Studio!
    </main>
  );
}
*/

import Hero from "../components/Hero";
import SelectedWorks from "../components/SelectedWorks";
import NewsletterSignup from "../components/NewsletterSignup";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWorks />
      <NewsletterSignup />
    </main>
  );
}
