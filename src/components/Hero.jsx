
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ArrowUpRight, Download } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-pink-500/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-zinc-400 uppercase">
            <span className="h-px w-8 bg-pink-500" />
            Hello, I'm Amisha Singh
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Turning Ideas
            <br />
            Into <span className="gradient-text">Digital Reality.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            Computer Science Engineering student and aspiring Software
            Developer with a passion for building modern web applications,
            exploring data, and solving real-world problems.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/Amisha_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <Download size={17} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-purple-400 hover:text-purple-300"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <span className="text-xs tracking-widest text-zinc-500 uppercase">
              Connect with me
            </span>

            <a
              href="https://github.com/amishaxb-0312"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-colors hover:text-pink-400"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="www.linkedin.com/in/amisha-singh-1949042b4"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition-colors hover:text-purple-400"
            >
              <FaLinkedinIn size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-5 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-600/30 blur-3xl" />

          <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-2 shadow-2xl shadow-purple-500/10">
            <img
              src="/images/amisha-avatar.png"
              alt="Amisha Singh"
              className="h-full w-full rounded-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#181818] px-5 py-4 shadow-xl">
            <p className="text-xs text-zinc-500">Currently</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Building & Learning ✨
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
