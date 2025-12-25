import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/* CERTIFICATE DATA */
const certificates = [
  { img: "/nit.jpeg", title: "NIT Rourkela SIP – 2025" },
  { img: "/sql.jpeg", title: "SQL Certification" },
  { img: "/udemy.jpeg", title: "Udemy Full Stack" },
  { img: "/nptel.jpeg", title: "NPTEL Course" },
];

const swipeConfidenceThreshold = 80;
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

export default function Certificates() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);

  /* AUTOPLAY */
  useEffect(() => {
    if (paused || open) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % certificates.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [paused, open]);

  /* ESC CLOSE */
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const prev = () =>
    setIndex((index - 1 + certificates.length) % certificates.length);
  const next = () =>
    setIndex((index + 1) % certificates.length);

  return (
    <>
      {/* ================= SECTION ================= */}
      <section
        id="certificates"
        className="relative py-20 md:py-24 bg-linear-to-br from-black via-green-900 to-black text-white"
      >
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12"
        >
          Certificates
        </motion.h2>

        {/* SLIDER */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative max-w-5xl mx-auto px-4"
        >
          <div className="relative flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) next();
                  else if (swipe > swipeConfidenceThreshold) prev();
                }}
                initial={{ x: 120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -120, opacity: 0 }}
                transition={{ duration: 0.45 }}
                onClick={() => setOpen(true)}
                className="
                  cursor-pointer
                  rounded-2xl
                  max-w-[320px] sm:max-w-105 md:max-w-140 lg:max-w-155
                  w-full
                  aspect-4/3 sm:aspect-16/10
                  overflow-hidden
                  border border-cyan-400/30
                  bg-black
                  shadow-[0_0_25px_rgba(34,211,238,0.3)]
                "
              >
                <img
                  src={certificates[index].img}
                  alt={certificates[index].title}
                  className="w-full h-full object-contain"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {/* ARROWS */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/70 px-3 py-2 rounded-full text-xl"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/70 px-3 py-2 rounded-full text-xl"
            >
              ›
            </button>
          </div>

          <p className="text-center mt-5 text-cyan-400 font-semibold">
            {certificates[index].title}
          </p>
        </div>
      </section>

      {/* ================= FULLSCREEN MODAL ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed inset-0 z-50
              bg-black/90 backdrop-blur-md
              flex items-center justify-center
              px-4
            "
            onClick={() => setOpen(false)}
          >
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) next();
                else if (swipe > swipeConfidenceThreshold) prev();
              }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >
              {/* CLOSE */}
              <button
                onClick={() => setOpen(false)}
                className="absolute -top-12 right-0 text-white text-3xl"
              >
                ✕
              </button>

              <img
                src={certificates[index].img}
                alt={certificates[index].title}
                className="w-full max-h-[85vh] object-contain rounded-xl"
                draggable={false}
              />

              <p className="text-center mt-4 text-cyan-400 font-semibold">
                {certificates[index].title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
