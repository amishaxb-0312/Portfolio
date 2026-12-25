import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
function App() {
  return (
    <main className="min-h-screen bg-[#151515] text-white">
      <h1 className="p-10 text-3xl font-bold">
        Amisha's Portfolio
      </h1>

      <Projects />
      <About/>
      <Skills/>
      <Experience/>
      <Education/>
    </main>
  );
}

export default App;