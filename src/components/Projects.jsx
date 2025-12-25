import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Brain Tumor Classification",
    tag: "Deep Learning • Medical AI",
    desc: "Deep learning based MRI tumor classification system with secure authentication and real-time prediction.",
    image: "/Brain.jpeg",
    github: "https://github.com/Kiran5077/Brain_tumour",
    live: "https://brain-tumour-61u1.vercel.app/",
    color: "#22d3ee",
    bg: "bg-gradient-to-br from-cyan-900/20 to-black",
  },

  {
    title: "Code Editor (HTML • CSS • JS)",
    tag: "Frontend • Web Tool",
    desc: "In-browser code editor supporting HTML, CSS, and JavaScript with live preview and responsive design.",
    image: "/code.jpeg",
    github: "https://github.com/Kiran5077/code_editor-project",
    live: "https://code-editor-project-sigma.vercel.app/",
    color: "#a78bfa",
    bg: "bg-gradient-to-br from-violet-900/20 to-black",
    editor: true,
  },

  {
    title: "University Website",
    tag: "Frontend • Education",
    desc: "Responsive university website with multiple departments, admission pages, and announcements.",
    image: "/nistt.jpeg",
    github: "https://github.com/Kiran5077/nist",
    live: "https://nist.vercel.app/",
    color: "#34d399",
    bg: "bg-gradient-to-br from-emerald-900/20 to-black",
  },

  {
    title: "Hostel Website",
    tag: "Frontend • Management",
    desc: "Hostel management website with room details, facilities, gallery, and contact pages.",
    image: "/hostel.jpeg",
    github: "https://github.com/Kiran5077/hostelwebsite",
    live: "https://hostelwebsite-theta.vercel.app/",
    color: "#f97316",
    bg: "bg-gradient-to-br from-orange-900/20 to-black",
  },

  {
    title: "Background Color Changer",
    tag: "JavaScript • Mini Project",
    desc: "Interactive background color changer using JavaScript with smooth transitions and user controls.",
    image: "/bg.jpeg",
    github: "https://github.com/Kiran5077/bgchange",
    live: "https://bgchange-beryl.vercel.app/",
    color: "#ec4899",
    bg: "bg-gradient-to-br from-pink-900/20 to-black",
  },

  {
    title: "Assignment Tracker System",
    tag: "Full Stack • University Project",
    desc: "University assignment tracking system for students and faculty with uploads, deadlines, and grading workflow.",
    image: "/assign.jpeg",
    color: "#f59e0b",
    bg: "bg-gradient-to-br from-amber-900/20 to-black",
    ongoing: true,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-black py-24 sm:py-28 md:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* HEADING */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center text-4xl sm:text-5xl md:text-6xl font-bold mb-16 text-white"
      >
        Projects
      </motion.h2>

      {/* PROJECT LIST */}
      <div className="max-w-6xl mx-auto space-y-20">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            {/* GLOW */}
            <div
              className="absolute -inset-16 blur-[90px] opacity-0 group-hover:opacity-100 transition duration-500"
              style={{
                background: `radial-gradient(circle, ${project.color}, transparent 65%)`,
              }}
            />

            {/* CARD */}
            <div
              className={`
                relative rounded-3xl overflow-hidden
                border border-white/10
                backdrop-blur-xl
                transition duration-500
                ${project.bg}
              `}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* IMAGE / CODE PREVIEW */}
                <div className="relative overflow-hidden">
                  {project.editor ? (
                    <div className="h-full p-6 bg-black text-green-400 font-mono text-sm">
                      <pre>
{`<!DOCTYPE html>
<html>
  <body>
    <h1>Hello World</h1>
  </body>
</html>`}
                      </pre>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
                  {/* TITLE */}
                  <h3 className="relative inline-block text-2xl md:text-3xl font-bold mb-4 text-white">
                    {project.title}
                    <span
                      className="absolute left-0 -bottom-2 h-0.5 w-full origin-left scale-x-0 group-hover:scale-x-100 transition duration-500"
                      style={{ backgroundColor: project.color }}
                    />
                  </h3>

                  <p className="text-sm text-gray-400 mb-4">
                    {project.tag}
                  </p>

                  <p className="text-gray-300 mb-6">
                    {project.desc}
                  </p>

                  {/* STATUS */}
                  {project.ongoing && (
                    <span className="inline-block mb-4 px-4 py-1 text-xs font-semibold rounded-full bg-yellow-500/20 text-yellow-400">
                      Currently Working
                    </span>
                  )}

                  {/* BUTTONS */}
                  <div className="flex flex-wrap gap-4">
                    {!project.ongoing && project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        className="px-6 py-3 rounded-xl border border-white/20 text-white hover:border-white transition"
                      >
                        <Github size={18} className="inline mr-2" />
                        GitHub
                      </a>
                    )}

                    {!project.ongoing && project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        className="px-6 py-3 rounded-xl transition"
                        style={{
                          backgroundColor: project.color + "22",
                          color: project.color,
                        }}
                      >
                        Live Demo
                        <ExternalLink size={16} className="inline ml-2" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
