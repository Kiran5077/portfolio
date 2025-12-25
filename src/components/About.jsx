import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Download } from "lucide-react";
import { useState, useEffect } from "react";

/* CONFIG */
const BORDER_THICKNESS = 6;
const ROTATION_SPEED = 8;

/* MULTI-COLOR THEMES */
const themes = [
  ["#ef4444", "#f97316", "#facc15"], // red → orange → yellow
  ["#22c55e", "#14b8a6", "#06b6d4"], // green → teal → cyan
  ["#3b82f6", "#6366f1", "#8b5cf6"], // blue → indigo → violet
  ["#ec4899", "#a855f7", "#6366f1"], // pink → purple → blue
];

/* Cursor bubble effect */
const createCursorBubble = (e) => {
  const bubble = document.createElement("span");
  bubble.className =
    "pointer-events-none fixed w-3 h-3 rounded-full bg-red-500 opacity-40";
  bubble.style.left = `${e.clientX}px`;
  bubble.style.top = `${e.clientY}px`;
  bubble.style.animation = "bubbleFade 0.6s ease-out forwards";
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 600);
};

export default function About() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  /* Auto theme change */
  useEffect(() => {
    const interval = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % themes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      onMouseMove={createCursorBubble}
      className="
        relative min-h-screen py-28
        bg-gradient-to-br from-black via-red-900 to-black
        text-white overflow-hidden
      "
    >
      {/* FLOATING BACKGROUND BUBBLES */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-red-800/30"
            style={{
              width: Math.random() * 10 + 6,
              height: Math.random() * 10 + 6,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: ["0%", "-120%"],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: Math.random() * 18 + 15,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <h2 className="relative z-10 text-5xl font-bold text-center mb-24">
        About Me
      </h2>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        {/* LEFT IMAGE – SLIDE FROM LEFT */}
        <motion.div
          initial={{ x: -120, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div
            className="relative w-64 h-64"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* GLOWING MULTI-COLOR ROTATING BORDER */}
            <motion.div
              className="absolute inset-0 rounded-full blur-sm"
              style={{
                background: `conic-gradient(
                  ${themes[themeIndex][0]},
                  ${themes[themeIndex][1]},
                  ${themes[themeIndex][2]},
                  ${themes[themeIndex][0]}
                )`,
                boxShadow: `
                  0 0 30px ${themes[themeIndex][1]},
                  0 0 60px ${themes[themeIndex][2]}
                `,
              }}
              animate={{ rotate: paused ? 0 : 360 }}
              transition={{
                repeat: paused ? 0 : Infinity,
                duration: ROTATION_SPEED,
                ease: "linear",
              }}
            />

            {/* INNER MASK */}
            <div
              className="absolute rounded-full bg-black"
              style={{ inset: BORDER_THICKNESS }}
            />

            {/* IMAGE */}
            <img
              src="/kp.jpeg"
              alt="Profile"
              className="absolute object-cover rounded-full"
              style={{
                inset: BORDER_THICKNESS + 4,
                width: `calc(100% - ${(BORDER_THICKNESS + 4) * 2}px)`,
                height: `calc(100% - ${(BORDER_THICKNESS + 4) * 2}px)`,
              }}
            />
          </div>
        </motion.div>

        {/* RIGHT CONTENT – SLIDE FROM RIGHT */}
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <InfoCard
            title="Who I Am"
            text="I am a final-year Computer Science student and an aspiring full-stack developer with experience in building responsive web applications using modern frontend and backend technologies. I enjoy solving problems, learning new tools, and developing real-world projects."
          />

          <InfoCard
            title="Education"
            text="B.Tech in Computer Science & Engineering (2026) – NIST University, Berhampur."
          />

          <motion.a
            href="/KIRAN KUMARI PADHY 2.pdf"
            download
            whileHover={{ scale: 1.1 }}
            className="
              inline-flex items-center gap-3 px-8 py-4 rounded-full
              font-semibold text-black shadow-2xl
              bg-gradient-to-r from-red-500 via-red-400 to-red-600
            "
          >
            <Download className="w-5 h-5" />
            Download Resume
          </motion.a>
        </motion.div>
      </div>

      {/* Cursor Bubble Animation */}
      <style>
        {`
          @keyframes bubbleFade {
            0% { transform: scale(1); opacity: 0.5; }
            100% { transform: scale(3); opacity: 0; }
          }
        `}
      </style>
    </section>
  );
}

/* 3D INFO CARD */
const InfoCard = ({ title, text }) => {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-40, 40], [8, -8]);
  const rotateY = useTransform(x, [-40, 40], [-8, 8]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.div
      onMouseMove={reduceMotion ? undefined : handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="p-6 rounded-2xl bg-white/10 border border-white/10"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-300 leading-relaxed">{text}</p>
    </motion.div>
  );
};
