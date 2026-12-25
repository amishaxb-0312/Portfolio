
import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="bg-[#151515] px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            MY ACADEMIC BACKGROUND
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Education
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl border border-white/10 bg-[#1c1c1c] p-7 md:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="mb-3 text-sm font-medium tracking-wider text-pink-400">
                UNDERGRADUATE
              </p>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                B.Tech – Computer Science & Engineering
              </h3>

              <p className="mt-3 text-lg text-gray-300">
                JSS Academy of Technical Education Noida
              </p>
            </div>

            <span className="w-fit rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-sm text-pink-300">
              2023 – 2027
            </span>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm leading-7 text-gray-400">
              Currently pursuing a Bachelor of Technology in Computer
              Science & Engineering, building knowledge in software
              development, data analytics
              and emerging technologies.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Education;
