
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#151515] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

        <div className="text-center md:text-left">
          <a href="#home" className="text-2xl font-bold tracking-wider text-white">
            AMISHA<span className="text-pink-400">.</span>
          </a>

          <p className="mt-2 text-sm text-gray-500">
            Building ideas into meaningful digital experiences.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <a href="#about" className="transition hover:text-pink-400">About</a>
          <a href="#skills" className="transition hover:text-pink-400">Skills</a>
          <a href="#projects" className="transition hover:text-pink-400">Projects</a>
          <a href="#contact" className="transition hover:text-pink-400">Contact</a>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/amishaxb-0312"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-white/10 p-3 text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="www.linkedin.com/in/amisha-singh-1949042b4"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-white/10 p-3 text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
          >
            <FaLinkedinIn size={18} />
          </a>
        </div>

      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-6 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Amisha Singh. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
