import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full flex gap-6 z-50"
    >
      {["Home", "Skills", "Projects", "Contact"].map(item => (
        <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-green-400">
          {item}
        </a>
      ))}
    </motion.nav>
  );
}
