
import { motion } from "framer-motion";
import {
  FaCode,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaDatabase,
  FaChartBar,
  FaGitAlt,
  FaGithub,
  FaBrain,
  FaWind,
  FaFileExcel,
} from "react-icons/fa";

const technologies = [
  { name: "C++", icon: FaCode, color: "#659AD2" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "FastAPI", icon: FaWind, color: "#009688" },
  { name: "SQL", icon: FaDatabase, color: "#4479A1" },
  { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
  { name: "Excel", icon: FaFileExcel, color: "#217346" },
  { name: "Machine Learning", icon: FaBrain, color: "#A855F7" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-pink-400 uppercase">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Tools I <span className="gradient-text">Work With.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
            Technologies and tools I use to develop applications,
            analyze data, and bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#151515] px-4 py-5 transition-all duration-300 hover:border-purple-500/40 hover:bg-[#1b1b1b]"
              >
                <Icon
                  size={27}
                  style={{ color: tech.color }}
                  className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                />

                <span className="text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 rounded-xl border border-pink-500/20 bg-gradient-to-r from-pink-500/[0.06] to-purple-500/[0.06] px-6 py-5"
        >
          <p className="text-sm text-zinc-300">
            <span className="font-semibold text-pink-400">
              Core Computer Science:
            </span>{" "}
            Data Structures & Algorithms, OOP, Problem Solving,
            DBMS and Computer Networks.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
