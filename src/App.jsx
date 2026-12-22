
import { motion } from "framer-motion";

import {
  Mail,
  Download,
  ArrowUpRight,
  Code2,
  Menu,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
const skills = [
  "C++",
  "Python",
  "JavaScript",
  "React",
  "SQL",
  "Power BI",
  "Machine Learning",
];

function App() {
  return (
    <main className="min-h-screen bg-[#151515] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#151515]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <a href="#home" className="text-2xl font-bold italic">
            Amisha<span className="text-pink-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-pink-400">Home</a>
            <a href="#projects" className="hover:text-pink-400">Projects</a>
            <a href="#experience" className="hover:text-pink-400">Experience</a>
            <a href="#about" className="hover:text-pink-400">About</a>
            <a href="#contact" className="hover:text-pink-400">Contact</a>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-white/30 px-5 py-2 text-sm transition hover:border-pink-400 hover:bg-pink-400 hover:text-black md:block"
          >
            Let's Talk
          </a>

          <button className="md:hidden" aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center"
      >

        {/* AVATAR PLACEHOLDER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-9 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-fuchsia-700 shadow-[0_0_50px_rgba(217,70,160,0.2)]"
        >
          <div className="flex h-[116px] w-[116px] items-center justify-center rounded-full bg-[#222]">
            <Code2 size={54} className="text-pink-300" />
          </div>
        </motion.div>

        {/* INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium tracking-[0.3em] text-pink-300">
            HELLO, I'M AMISHA
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            I build things with code
            <br />
            and turn ideas into{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              reality!
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            I'm a Computer Science Engineering student passionate about
            software development, data analytics and AI-powered applications.
            I love solving problems and building meaningful digital experiences.
          </p>
        </motion.div>

        {/* CTA BUTTONS */}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-pink-400"
          >
            Get In Touch <ArrowUpRight size={17} />
          </a>

          <a
            href="/Amisha_Resume.pdf"
            download
            className="flex items-center gap-2 rounded-full border border-white/50 px-7 py-3 text-sm font-semibold transition hover:border-pink-400 hover:text-pink-400"
          >
            Download CV <Download size={16} />
          </a>
        </div>

        {/* SOCIAL LINKS */}
        {/* SOCIAL LINKS */}
<div className="mt-7 flex gap-5 text-gray-400">

  <a
    href="https://github.com/amishaxb-0312"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <FaGithub
      size={20}
      className="transition hover:text-pink-400"
    />
  </a>

  <a
    href="www.linkedin.com/in/amisha-singh-1949042b4"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn
      size={20}
      className="transition hover:text-pink-400"
    />
  </a>

  <a
    href="mailto:your-amishaxb@gmail.com"
    aria-label="Email"
  >
    <Mail
      size={20}
      className="transition hover:text-pink-400"
    />
  </a>

</div>

        {/* TECHNOLOGIES */}
        <div className="mt-20 w-full max-w-2xl">
          <p className="mb-8 text-xs font-semibold tracking-[0.3em] text-gray-500">
            EXPERIENCE WITH
          </p>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-5">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-sm font-medium text-gray-400 transition hover:text-pink-400"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
