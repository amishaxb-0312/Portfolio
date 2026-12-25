import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
function App() {
  return (
    <>
    <Navbar/>
    <main className="min-h-screen bg-[#151515] text-white">
      <h1 className="p-10 text-3xl font-bold">
        Amisha's Portfolio
      </h1>

      <Projects />
      <Hero/>
      <About/>
      <Skills/>
      <Experience/>
      <Education/>
      <Contact/>
    </main>
    <Footer/>
    </>
  );
}

export default App;