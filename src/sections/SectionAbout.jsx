import React from "react";
import { motion } from "framer-motion";
import { FadeSection } from "../components/FadeSection";
import { fadeInUp, staggerContainer } from "../data/animations";


export function SectionAbout({ t }) {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-8 md:px-16 lg:px-24"
    >
      <FadeSection>
       
        <motion.div variants={fadeInUp} className="mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-2
                        text-neutral-400 dark:text-neutral-500">
            {t.about.subtitle}
          </p>
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight
                       text-neutral-900 dark:text-neutral-50"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {t.about.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <motion.p
              variants={fadeInUp}
              className="text-lg leading-relaxed mb-4
                         text-neutral-700 dark:text-neutral-300"
            >
              {t.about.bio}
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="text-base leading-relaxed mb-10
                         text-neutral-500 dark:text-neutral-400"
            >
              {t.about.bio2}
            </motion.p>

          
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-3 gap-4"
            >
              {t.about.stats.map((stat) => (
                <div
                  key={stat.num}
                  className="p-4 rounded-xl
                             border border-neutral-200 dark:border-neutral-800
                             bg-neutral-100 dark:bg-neutral-900"
                >
                  <div className="text-2xl font-black mb-1
                                  text-neutral-900 dark:text-neutral-100">
                    {stat.num}
                  </div>
                  <div className="text-xs leading-tight
                                  text-neutral-500 dark:text-neutral-500">
                    {stat.label1}
                    <br />
                    {stat.label2}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          
          <div>
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold tracking-widest uppercase mb-6
                         text-neutral-400"
            >
              {t.about.skills}
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-0">
              {t.about.stack.map((skill, i) => (
                <motion.div
                  key={skill}
                  variants={fadeInUp}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3 py-3
                             border-b border-neutral-100 dark:border-neutral-900
                             cursor-default"
                >
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0
                                  bg-neutral-400 dark:bg-neutral-600" />
                  <span className="text-sm text-neutral-700 dark:text-neutral-300">
                    {skill}
                  </span>
                  <span className="ml-auto text-xs
                                   text-neutral-300 dark:text-neutral-700">
                    0{i + 1}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </FadeSection>
    </section>
  );
}