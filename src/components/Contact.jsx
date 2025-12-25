import { Mail, Github, Linkedin, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const colors = [
    "from-cyan-400 via-blue-500 to-purple-600",
    "from-pink-400 via-purple-500 to-indigo-600",
    "from-green-400 via-teal-500 to-cyan-600",
  ];

  const colorIndex = 0;

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="min-h-screen snap-start flex items-center py-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 text-center w-full"
      >
        {/* TITLE */}
        <motion.h2
          variants={item}
          className={`text-5xl md:text-6xl font-bold mb-8 bg-linear-to-r ${
            colors[colorIndex % colors.length]
          } bg-clip-text text-transparent`}
        >
          Let’s Build Something Great
        </motion.h2>

        {/* SUBTEXT */}
        <motion.p
          variants={item}
          className="text-xl text-gray-300 mb-14"
        >
          Final-year Computer Science student passionate about building
          modern, scalable, and user-focused web applications.
        </motion.p>

        {/* CONTACT CARDS */}
        <motion.div
          variants={container}
          className="grid md:grid-cols-3 gap-6 mb-14"
        >
          {[
            {
              icon: Mail,
              title: "Email",
              value: "kiranpadhy2004@gmail.com",
              link: "mailto:kiranpadhy2004@gmail.com",
            },
            {
              icon: Github,
              title: "GitHub",
              value: "Kiran5077",
              link: "https://github.com/Kiran5077",
            },
            {
              icon: Linkedin,
              title: "LinkedIn",
              value: "View Profile",
              link: "https://linkedin.com/in/kiran-kumari-padhy-504869273/",
            },
          ].map((itemData, i) => (
            <motion.a
              variants={item}
              key={i}
              href={itemData.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08, y: -6 }}
              className="
                bg-linear-to-br from-white/5 to-white/10
                backdrop-blur-lg rounded-xl p-6
                transition-all duration-300
                border border-white/10
                hover:border-cyan-400/40
                hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]
              "
            >
              <itemData.icon className="w-10 h-10 mx-auto mb-4 text-cyan-400" />
              <h3 className="font-semibold mb-2">{itemData.title}</h3>
              <p className="text-sm text-gray-400 break-all">
                {itemData.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        {/* ACTION BUTTONS */}
        <motion.div
          variants={item}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.a
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:kiranpadhy2004@gmail.com"
            className="
              bg-linear-to-r from-cyan-500 to-purple-600
              px-8 py-4 rounded-full font-semibold text-lg
              transition-all duration-300
              flex items-center gap-2
              shadow-[0_0_25px_rgba(34,211,238,0.35)]
            "
          >
            <Mail className="w-5 h-5" />
            Get in Touch
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="/KIRAN KUMARI PADHY 2.pdf"
            className="
              bg-white/10 backdrop-blur-lg
              px-8 py-4 rounded-full font-semibold text-lg
              transition-all duration-300
              border border-cyan-400/30
              hover:bg-white/20
              flex items-center gap-2
            "
          >
            <Download className="w-5 h-5" />
            Resume
          </motion.a>
        </motion.div>

        {/* FOOTER NOTE */}
        <motion.div
          variants={item}
          className="
            mt-16 p-6
            bg-linear-to-r from-cyan-500/10 to-purple-500/10
            backdrop-blur-lg rounded-xl
            border border-cyan-500/20
          "
        >
          <p className="text-gray-300">
            💼 <span className="text-white font-semibold">Open to</span>:
            Frontend Developer | Full-Stack Intern | Graduate Engineer Roles
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
