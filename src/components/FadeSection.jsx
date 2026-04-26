import React from "react";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer } from "../data/animations";


export function FadeSection({ children, className = "", margin = "-80px" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin });

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}