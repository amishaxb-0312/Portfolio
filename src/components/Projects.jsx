
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#151515] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            MY WORK
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-4xl font-bold md:text-5xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                Projects.
              </span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              I combine software development, data analytics
              and AI to build practical solutions to real-world problems.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="https://github.com/amishaxb-0312"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-7 py-3 text-sm transition hover:border-pink-400 hover:text-pink-400"
          >
            More on GitHub ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
