
import { motion } from "framer-motion";
import { Code2, GraduationCap, BriefcaseBusiness } from "lucide-react";

function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Tech in Computer Science & Engineering",
    },
    {
      icon: BriefcaseBusiness,
      title: "Experience",
      description: "3-month Data Analytics Internship",
    },
    {
      icon: Code2,
      title: "Interests",
      description: "Software Development, AI & Data Analytics",
    },
  ];

  return (
    <section id="about" className="bg-[#191919] px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">Me.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-12 md:grid-cols-2">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-white">
              Building ideas into meaningful digital experiences.
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              I'm Amisha Singh, a Computer Science and Engineering
              student passionate about technology, problem-solving
              and continuous learning.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              I have hands-on experience in frontend development,
              data analytics and machine learning. Through academic
              and personal projects, I enjoy transforming ideas
              and data into practical solutions.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              I'm currently strengthening my software development
              and problem-solving skills while exploring opportunities
              to contribute to impactful technical projects.
            </p>
          </motion.div>

          {/* Highlights */}
          <div className="flex flex-col gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#202020] p-6 transition hover:border-pink-400/40"
                >
                  <div className="rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-4">
                    <Icon className="text-pink-400" size={25} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
