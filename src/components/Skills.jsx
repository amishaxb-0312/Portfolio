
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["C++", "Python", "JavaScript", "Java"],
  },
  {
    title: "Frontend Development",
    number: "02",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    title: "Data Structures & Algorithms",
    number: "03",
    skills: ["DSA", "Problem Solving", "OOP", "STL"],
  },
  {
    title: "Data Analytics",
    number: "04",
    skills: ["SQL", "Excel", "Power BI", "Data Visualization"],
  },
  {
    title: "AI & Tools",
    number: "05",
    skills: ["Machine Learning", "FastAPI", "Git", "GitHub"],
  },
];

function Skills() {
  return (
    <section id="skills" className="bg-[#151515] px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            WHAT I KNOW
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-4xl font-bold md:text-5xl">
              My{" "}
              <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                Skills.
              </span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Technologies and tools I use to solve problems,
              build applications and turn data into insights.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-white/10 bg-[#1c1c1c] p-7 transition duration-300 hover:-translate-y-1 hover:border-pink-400/40"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white transition group-hover:text-pink-400">
                  {category.title}
                </h3>

                <span className="text-sm font-medium text-gray-600">
                  {category.number}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition duration-300 hover:border-pink-400/50 hover:bg-pink-500/10 hover:text-pink-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
