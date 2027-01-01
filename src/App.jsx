import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import useSmoothScroll from "./hooks/useSmoothScroll";
import { useTranslation } from "react-i18next";

function App() {
  useSmoothScroll();
  const { t } = useTranslation(["navbar"]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <Navbar />
      <main className="main" id="main" tabIndex={-1}>
        <AboutMe />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

export default App;
