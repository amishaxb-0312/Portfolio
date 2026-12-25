
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

function Contact() {
  const email = "amishaxb@gmail.com";

  return (
    <section id="contact" className="bg-[#191919] px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-pink-400">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Get In{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Touch.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-white">
              Have a project or opportunity in mind?
            </h3>

            <p className="mt-5 leading-8 text-gray-400">
              I'm always open to discussing new opportunities,
              collaborating on interesting projects and connecting
              with people in technology.
            </p>

            <a
              href={`mailto:${email}`}
              className="mt-8 flex w-fit items-center gap-4 rounded-xl border border-white/10 bg-[#202020] p-5 transition hover:border-pink-400/50"
            >
              <FaEnvelope className="text-xl text-pink-400" />
              <div>
                <p className="text-xs text-gray-500">EMAIL ME</p>
                <p className="mt-1 text-sm text-white">{email}</p>
              </div>
            </a>

            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/amishaxb-0312"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-white/10 bg-[#202020] p-4 text-xl text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
              >
                <FaGithub />
              </a>

              <a
                href="www.linkedin.com/in/amisha-singh-1949042b4"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-white/10 bg-[#202020] p-4 text-xl text-gray-300 transition hover:border-pink-400 hover:text-pink-400"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-[#202020] p-7 md:p-9"
          >
            <h3 className="mb-6 text-xl font-semibold text-white">
              Send me a message
            </h3>

            <form
              action={`https://formsubmit.co/${email}`}
              method="POST"
              className="space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="true"
              />

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-white/10 bg-[#191919] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-pink-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-white/10 bg-[#191919] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-pink-400"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#191919] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-pink-400"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-4 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Send Message ↗
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
