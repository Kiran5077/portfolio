import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

/* 🫧 Cursor bubble effect */
const createCursorBubble = (e) => {
  const bubble = document.createElement("span");
  bubble.className =
    "pointer-events-none fixed w-3 h-3 rounded-full bg-cyan-400 opacity-40";
  bubble.style.left = `${e.clientX}px`;
  bubble.style.top = `${e.clientY}px`;
  bubble.style.animation = "bubbleFade 0.6s ease-out forwards";
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 600);
};

export default function Internship() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="internship"
        onMouseMove={createCursorBubble}
        className="
          relative min-h-screen py-24 md:py-28
          bg-linear-to-br from-black via-pink-900 to-black
          text-white snap-start overflow-hidden
        "
      >
        {/* 🚀 FAST FLOATING BACKGROUND BUBBLES */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(35)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-cyan-300/40"
              style={{
                width: Math.random() * 10 + 6,
                height: Math.random() * 10 + 6,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 120 + 20}%`,
              }}
              animate={{
                y: ["0%", "-200%"],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: Math.random() * 8 + 6,   // 🔥 faster
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-4xl md:text-5xl font-bold text-center mb-16 md:mb-24"
        >
          Internship
        </motion.h2>

        {/* CARD CONTAINER – SLIDE FROM BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex justify-center"
        >
          {/* ANIMATED GRADIENT BORDER */}
          <motion.div
            className="relative w-full max-w-4xl rounded-3xl p-0.75"
            style={{
              background:
                "linear-gradient(120deg, #0ea5e9, #22d3ee, #0ea5e9)",
              backgroundSize: "300% 300%",
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* CARD */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="
                relative h-75 sm:h-90 md:h-105
                rounded-3xl overflow-hidden bg-black
              "
            >
              {/* IMAGE */}
              <img
                src="/Brain.jpeg"
                alt="NIT Rourkela Internship"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/60" />

              {/* TEXT BOX */}
              <div
                className="
                  absolute bottom-4 sm:bottom-6 md:bottom-8
                  left-4 sm:left-6 md:left-8
                  right-4 sm:right-6 md:right-8
                  bg-black/70
                  border border-white/20
                  rounded-2xl
                  p-4 sm:p-5 md:p-6
                "
              >
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1">
                  Research & Web Development Intern
                </h3>

                <p className="text-cyan-400 font-semibold text-sm sm:text-base">
                  NIT Rourkela
                </p>

                <p className="text-xs sm:text-sm text-gray-300 mb-2 sm:mb-3">
                  May 2024 – July 2024
                </p>

                <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                  Built an AI-powered brain tumor detection system and deployed
                  full-stack applications using React, Flask, and Vercel.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://brain-tumour-61u1.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      px-4 sm:px-5 py-2 rounded-full
                      bg-cyan-500 text-black font-semibold
                      hover:scale-105 transition
                    "
                  >
                    View Project
                  </a>

                  <button
                    onClick={() => setOpen(true)}
                    className="
                      px-4 sm:px-5 py-2 rounded-full
                      bg-white/20 hover:bg-white/30 transition
                    "
                  >
                    View Certificate
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Cursor bubble animation */}
        <style>
          {`
            @keyframes bubbleFade {
              0% { transform: scale(1); opacity: 0.5; }
              100% { transform: scale(3); opacity: 0; }
            }
          `}
        </style>
      </section>

      {/* CERTIFICATE MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full mx-4 rounded-2xl bg-black border border-white/20 p-4"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 text-white text-xl"
              >
                ✕
              </button>

              <img
                src="/nit.jpeg"
                alt="Internship Certificate"
                className="w-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
