import React from "react";
import { motion } from "framer-motion";
import { FadeSection } from "../components/FadeSection";
import { IconArrow } from "../components/Icons";
import { fadeInUp } from "../data/animations";


export function SectionHome({ t, onScrollTo }) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center
                 px-8 md:px-16 lg:px-24
                 pt-20 md:pt-0"
    >
      <FadeSection className="max-w-2xl w-full">
       
        <motion.p
          variants={fadeInUp}
          className="text-sm font-medium tracking-widest uppercase mb-4
                     text-neutral-400 dark:text-neutral-500"
        >
          {t.home.greeting}
        </motion.p>

       
        <motion.h1
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-4
                     text-neutral-900 dark:text-neutral-50"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {t.home.name}
        </motion.h1>

       
        <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-neutral-400 dark:bg-neutral-600" />
          <span className="text-lg font-light text-neutral-500 dark:text-neutral-400">
            {t.home.role}
          </span>
        </motion.div>

       
        <motion.p
          variants={fadeInUp}
          className="text-base leading-relaxed mb-10 max-w-md
                     text-neutral-600 dark:text-neutral-400"
        >
          {t.home.description}
        </motion.p>

        
        <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onScrollTo("projects")}
            className="flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold
                       transition-colors duration-200
                       bg-neutral-900 dark:bg-neutral-100
                       text-white dark:text-neutral-900
                       hover:bg-neutral-700 dark:hover:bg-neutral-300"
          >
            {t.home.cta} <IconArrow />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onScrollTo("contact")}
            className="flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold
                       transition-colors duration-200
                       border border-neutral-300 dark:border-neutral-700
                       text-neutral-700 dark:text-neutral-300
                       hover:border-neutral-900 dark:hover:border-neutral-300
                       hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            {t.home.ctaSecondary}
          </motion.button>
        </motion.div>
      </FadeSection>
    </section>
  );
}