
export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.11 },
  },
};

export const sidebarDesktop = {
  expanded: {
    width: 240,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
  collapsed: {
    width: 72,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const sidebarMobile = {
  open: {
    x: 0,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
  closed: {
    x: "-100%",
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};
