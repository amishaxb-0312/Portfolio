
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    symbol: "</>",
    title: "Frontend Development",
    description:
      "Building responsive, modern and user-friendly web interfaces with React, JavaScript, HTML and CSS.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    symbol: "↗",
    title: "Data Analytics",
    description:
      "Transforming raw data into meaningful insights through data cleaning, visualization and interactive dashboards.",
    tags: ["Python", "SQL", "Power BI"],
  },
  {
    number: "03",
    symbol: "{ }",
    title: "Problem Solving",
    description:
      "Applying programming fundamentals and algorithmic thinking to solve complex computational problems.",
    tags: ["C++", "DSA", "OOP"],
  },
];

function About() {
  return (
    <section id="about" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-pink-400 uppercase">
              Get to Know Me
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              More Than Just
              <br />
              <span className="gradient-text">Writing Code.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-zinc-400 lg:justify-self-end">
            I'm Amisha Singh, a Computer Science Engineering student
            passionate about technology, development and data-driven
            problem solving. I enjoy turning ideas into practical digital
            experiences and continuously learning new technologies.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#151515] p-7 transition-all duration-300 hover:border-purple-500/40 hover:bg-[#191919]"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="text-sm tracking-widest text-zinc-600">
                  / {service.number}
                </span>

                <span className="gradient-text text-3xl font-bold">
                  {service.symbol}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="text-sm leading-7 text-zinc-400">
                {service.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400 transition-colors group-hover:border-purple-500/30 group-hover:text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="absolute bottom-8 right-7 text-sm text-zinc-600 transition-colors group-hover:text-pink-400">
                ↗
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 grid gap-5 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-white/[0.07] bg-[#151515] p-6">
            <p className="text-xs tracking-widest text-zinc-500 uppercase">
              Education
            </p>
            <h3 className="mt-3 text-lg font-semibold text-white">
              B.Tech Computer Science
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Jaswant University · 2023–2027
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-[#151515] p-6">
            <p className="text-xs tracking-widest text-zinc-500 uppercase">
              Experience
            </p>
            <h3 className="mt-3 text-lg font-semibold text-white">
              Data Analytics Intern
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Axlero Innovative Solutions · 3 Months
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
