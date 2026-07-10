// Shared Framer Motion vocabulary — fast and subtle, not showy.
import { easeOut, type Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOut, delay: i * 0.06 },
  }),
};

export const viewportOnce = { once: true, amount: 0.15 } as const;
