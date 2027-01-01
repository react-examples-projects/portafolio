import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import useSmoothScroll from "./hooks/useSmoothScroll";

function App() {
  useSmoothScroll();

  return (
    <>
      <Navbar />
      <main className="main">
        <AboutMe />
        <Projects />
        <Footer />
      </main>
    </>
  );
}

export default App;
