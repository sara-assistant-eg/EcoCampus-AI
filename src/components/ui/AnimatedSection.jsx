import { motion } from "framer-motion";

const OFFSETS = {
  up: { y: 48, x: 0 },
  left: { x: -64, y: 0 },
  right: { x: 64, y: 0 },
  zoom: { scale: 0.92, y: 0, x: 0 },
};

/**
 * Fades content in on scroll.
 * Variants: "up" (fade-up), "left" (fade-left), "right" (fade-right), "zoom".
 */
export default function AnimatedSection({
  variant = "up",
  delay = 0,
  amount = 0.2,
  className = "",
  children,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...OFFSETS[variant] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
