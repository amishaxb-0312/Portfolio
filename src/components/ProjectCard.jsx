
import { motion } from "framer-motion";

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1c] transition-all duration-300 hover:-translate-y-2 hover:border-pink-400/50"
    >
      {/* Preview */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-[#30202e] to-[#252525]">
        <span className="text-sm tracking-[0.3em] text-gray-400">
          {project.title}
        </span>

        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-[10px] tracking-wider text-pink-300">
          {project.category}
        </span>
      </div>

      {/* Details */}
      <div className="p-6">
        <h3 className="text-xl font-bold transition group-hover:text-pink-400">
          {project.title}
        </h3>

        <p className="mt-3 min-h-20 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* GitHub link */}
        <div className="mt-7 border-t border-white/10 pt-5">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 transition hover:text-pink-400"
            >
              View on GitHub ↗
            </a>
          ) : (
            <span className="text-sm text-gray-500">
              Project repository coming soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
