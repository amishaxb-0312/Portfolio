
import { motion } from "framer-motion";

function Experience() {
  return (
    <section id="experience" className="bg-[#191919] px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            MY JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Work{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Experience.
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl border border-white/10 bg-[#202020] p-7 md:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

            <div>
              <p className="mb-3 text-sm font-medium tracking-wider text-pink-400">
                DATA ANALYTICS INTERNSHIP
              </p>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Data Analytics Intern
              </h3>

              <p className="mt-2 text-lg text-gray-300">
                Axlero Innovative Solutions
              </p>
            </div>

            <span className="w-fit rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-sm text-pink-300">
              3 Months
            </span>
          </div>

          <div className="mt-8 border-t border-white/10 pt-7">
            <h4 className="mb-4 font-semibold text-white">
              Key Responsibilities & Learning
            </h4>

            <ul className="space-y-3 text-sm leading-7 text-gray-400">
              <li>• Worked on data analytics tasks and practical business problems.</li>
              <li>• Used SQL, Python, Excel and Power BI for data analysis and reporting.</li>
              <li>• Explored data cleaning, transformation and visualization techniques.</li>
              <li>• Developed analytical and problem-solving skills through hands-on work.</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {["SQL", "Python", "Excel", "Power BI", "Data Analysis"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;
