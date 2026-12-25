
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-[#151515] px-6 py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">

        {/* Profile Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 h-36 w-36 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 p-[4px] shadow-lg shadow-pink-500/20"
        >
          <div className="h-full w-full overflow-hidden rounded-full bg-[#202020]">
            <img
              src="/images/amisha-avatar.png"
              alt="Amisha Singh"
              className="h-full w-full rounded-full object-cover object-center"
            />
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="mb-5 text-sm font-medium tracking-[0.35em] text-pink-400">
            HELLO, I'M AMISHA SINGH
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-7xl">
            Turning Ideas Into{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Digital Reality.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Computer Science Engineering student and aspiring Software
            Developer passionate about building web applications,
            exploring AI and transforming data into meaningful insights.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap justify-center gap-4"
        >
          <a
            href="/Amisha_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 text-sm font-semibold text-white transition hover:scale-105"
          >
            Download Resume ↗
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:border-pink-400 hover:text-pink-400"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 flex justify-center gap-5"
        >
          <a
            href="https://github.com/amishaxb-0312"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-white/10 p-4 text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="www.linkedin.com/in/amisha-singh-1949042b4"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-white/10 p-4 text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
          >
            <FaLinkedinIn size={20} />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <p className="mt-12 text-xs tracking-widest text-gray-600">
          SCROLL TO EXPLORE ↓
        </p>

      </div>
    </section>
  );
}

export default Hero;
