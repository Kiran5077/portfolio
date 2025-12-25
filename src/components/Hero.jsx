import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTypewriter } from "react-simple-typewriter";

/* THEMES */
const themes = [
  { bg: "from-black via-indigo-900 to-black", accent: "#a78bfa" },
  { bg: "from-black via-rose-900 to-black", accent: "#fb7185" },
  { bg: "from-black via-amber-900 to-black", accent: "#f59e0b" },
  { bg: "from-black via-emerald-900 to-black", accent: "#34d399" },
];

const roles = [
  "Full-Stack Developer",
  "React Developer",
  "Frontend Developer",
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);

  /* Auto theme */
  useEffect(() => {
    const i = setInterval(
      () => setThemeIndex((p) => (p + 1) % themes.length),
      6000
    );
    return () => clearInterval(i);
  }, []);

  /* TYPEWRITER FOR NAME */
  const [nameText] = useTypewriter({
    words: ["Kiran Kumari Padhy"],
    loop: false,
    typeSpeed: 80,
  });

  /* TYPEWRITER FOR ROLE */
  const [roleText] = useTypewriter({
    words: roles,
    loop: true,
    typeSpeed: 90,
    deleteSpeed: 60,
    delaySpeed: 1500,
  });

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div
      className={`relative min-h-screen bg-gradient-to-br ${themes[themeIndex].bg} text-white overflow-hidden`}
    >
      {/* 🫧 BACKGROUND BUBBLES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: 10,
              height: 10,
              backgroundColor: themes[themeIndex].accent,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 120 + 20}%`,
              opacity: 0.35,
            }}
            animate={{ y: ["0%", "-140%"], opacity: [0, 0.5, 0] }}
            transition={{
              duration: Math.random() * 14 + 12,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1
            className="text-2xl font-bold"
            style={{ color: themes[themeIndex].accent }}
          >
            KP
          </h1>

          <div className="hidden md:flex gap-8">
            {["home", "about", "internship", "skills", "projects", "contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="hover:text-white/80 transition"
                >
                  {item.toUpperCase()}
                </button>
              )
            )}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black/90"
          >
            <div className="flex flex-col items-center py-6 border-b border-white/10">
              <img
                src="/kp.jpeg"
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4"
                style={{ borderColor: themes[themeIndex].accent }}
              />
              <p className="mt-3 font-semibold">Kiran Kumari Padhy</p>
            </div>

            {["home", "about", "internship", "skills", "projects", "contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full px-8 py-4 text-left hover:bg-white/10"
                >
                  {item.toUpperCase()}
                </button>
              )
            )}
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <motion.section
        id="home"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative z-10"
      >
        {/* 🔥 NAME WITH TYPE + GRADIENT COLOR */}
        <h1
          className="
            text-5xl md:text-7xl font-extrabold mb-6
            bg-clip-text text-transparent
            animate-gradient
          "
          style={{
            backgroundImage: `
              linear-gradient(
                120deg,
                ${themes[themeIndex].accent},
                #ffffff,
                ${themes[themeIndex].accent}
              )
            `,
            WebkitTextStroke: `1.5px ${themes[themeIndex].accent}`,
          }}
        >
          {nameText}
        </h1>

        {/* ROLE */}
        <p
          className="text-xl md:text-2xl font-semibold mb-6"
          style={{ color: themes[themeIndex].accent }}
        >
          {roleText}
        </p>

        <p className="max-w-2xl text-gray-300 mb-10">
          I build modern, scalable web applications with clean UI and real-world
          impact.
        </p>

        <div className="flex gap-6">
          <button
            onClick={() => scrollToSection("projects")}
            className="px-8 py-3 rounded-full bg-orange-500 text-black font-semibold hover:scale-105 transition"
          >
            View Projects
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3 rounded-full border border-white/30 hover:bg-white/10 transition"
          >
            Contact Me
          </button>
        </div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 text-white/60"
        >
          <ChevronDown size={36} />
        </motion.div>
      </motion.section>

      {/* STYLE */}
      <style>{`
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientMove 3s linear infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}
