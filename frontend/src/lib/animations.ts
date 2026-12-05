import { Variants } from "framer-motion";

/**
 * Enterprise-grade subtle viewport configuration (Microsoft, Stripe, Linear style).
 * Triggers with soft entrance motion as elements scroll into view.
 */
export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.05,
};

// Backward-compatible alias
export const VIEWPORT_60 = VIEWPORT_CONFIG;

/**
 * Subtle card / content block entrance.
 * Uses soft opacity (0.6) and small vertical offset (8px) so no content appears blank or jarring.
 */
export const fadeInUpVariants: Variants = {
  hidden: { opacity: 0.6, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Enterprise container wrapper. Container itself is always 100% visible
 * while child cards smoothly adjust.
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.01,
    },
  },
};

/**
 * Subtle scale-up for key badges, banners and interactive focus blocks.
 */
export const scaleUpVariants: Variants = {
  hidden: { opacity: 0.65, scale: 0.99, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
