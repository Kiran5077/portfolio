import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { skills } from "../data/skills";

/* 🎨 Gradient palettes */
const GRADIENTS = [
  ["#22d3ee", "#3b82f6", "#a855f7"],
  ["#f97316", "#f43f5e", "#ec4899"],
  ["#84cc16", "#22c55e", "#14b8a6"],
  ["#6366f1", "#8b5cf6", "#d946ef"],
  ["#06b6d4", "#0ea5e9", "#6366f1"],
  ["#facc15", "#fb923c", "#f97316"],
];

function getGradientFromText(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

/* ================= FLOATING BACKGROUND ================= */
const FloatingTechBackground = ({ icons }) => {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const onMove = (e) => {
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <div
      onMouseMove={reduceMotion ? undefined : onMove}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {icons.map((Icon, i) => {
        const depth = (i % 5 + 1) * 14;
        const x = useTransform(mouseX, (v) => v * depth);
        const y = useTransform(mouseY, (v) => v * depth);

        return (
          <motion.div
            key={i}
            className="absolute text-white/30 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            style={{
              fontSize: `${56 + (i % 4) * 18}px`,
              left: `${(i * 19) % 100}%`,
              top: `${(i * 27) % 100}%`,
              x,
              y,
            }}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -120, 0],
                    x: [0, 80, 0],
                    rotate: [0, 15, -15, 0],
                  }
            }
            transition={{
              duration: 12 + (i % 4) * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon />
          </motion.div>
        );
      })}
    </div>
  );
};

/* ================= MAIN ================= */
function Skills3D() {
  const ALL_SKILL_ICONS = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.programming,
    ...skills.tools,
  ].map((s) => s.icon);

  return (
    <section
      id="skills"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      <FloatingTechBackground icons={ALL_SKILL_ICONS} />

      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Skills
        </h2>

        <SkillSection title="Frontend" color="text-cyan-400" data={skills.frontend} />
        <SkillSection title="Backend" color="text-purple-400" data={skills.backend} />
        <SkillSection title="Programming Languages" color="text-orange-400" data={skills.programming} />
        <SkillSection title="Tools & Platforms" color="text-emerald-400" data={skills.tools} />
      </div>
    </section>
  );
}

export default Skills3D;

/* ================= SECTION ================= */
const SkillSection = ({ title, color, data }) => (
  <div className="mb-20 px-6">
    <h3 className={`text-2xl md:text-3xl mb-10 ${color}`}>{title}</h3>
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
      {data.map((skill, i) => (
        <SkillCard key={i} skill={skill} />
      ))}
    </div>
  </div>
);

/* ================= CARD ================= */
const SkillCard = ({ skill }) => {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const rotateX = useTransform(tiltY, [-50, 50], [12, -12]);
  const rotateY = useTransform(tiltX, [-50, 50], [-12, 12]);

  const [c1, c2, c3] = getGradientFromText(skill.name);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();

    tiltX.set(e.clientX - r.left - r.width / 2);
    tiltY.set(e.clientY - r.top - r.height / 2);

    glowX.set(((e.clientX - r.left) / r.width) * 100);
    glowY.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <motion.div
      onMouseMove={reduceMotion ? undefined : onMove}
      onMouseLeave={() => {
        tiltX.set(0);
        tiltY.set(0);
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: reduceMotion ? 1 : 1.07 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="
        relative rounded-2xl p-6
        backdrop-blur-xl
        bg-white/5
        border border-white/15
        cursor-pointer overflow-hidden
      "
    >
      {/* 🌈 CURSOR FOLLOWING GLOW */}
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        whileHover={{ opacity: 1 }}
        style={{
          backgroundImage: `radial-gradient(
            300px circle at ${glowX.get()}% ${glowY.get()}%,
            ${c1}55,
            transparent 45%
          )`,
        }}
      />

      {/* 🌊 SOFT GRADIENT BASE */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(120deg, ${c1}, ${c2}, ${c3})`,
          backgroundSize: "300% 300%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* CONTENT */}
      <div className="relative z-10">
        <div className="text-4xl mb-4" style={{ transform: "translateZ(40px)" }}>
          <skill.icon />
        </div>

        <h4 className="text-lg font-semibold mb-3" style={{ transform: "translateZ(30px)" }}>
          {skill.name}
        </h4>

        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 0.8 }}
            style={{
              backgroundImage: `linear-gradient(to right, ${c1}, ${c2})`,
            }}
            className="h-full"
          />
        </div>

        <p className="text-right text-sm mt-2">{skill.level}%</p>
      </div>
    </motion.div>
  );
};
