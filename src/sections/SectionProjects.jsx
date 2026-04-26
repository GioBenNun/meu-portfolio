import React from "react";
import { motion } from "framer-motion";
import { FadeSection } from "../components/FadeSection";
import { IconArrowUpRight } from "../components/Icons";
import { fadeInUp } from "../data/animations";


function ProjectCard({ project }) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      className="group p-8 rounded-2xl cursor-pointer
                 transition-colors duration-200
                 border border-neutral-200 dark:border-neutral-800
                 bg-neutral-50 dark:bg-neutral-900
                 hover:border-neutral-400 dark:hover:border-neutral-600"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            {project.category}
          </span>
          <h3 className="text-xl font-bold mt-1 text-neutral-900 dark:text-neutral-100">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs text-neutral-400 dark:text-neutral-500">{project.year}</span>
          <motion.span
            whileHover={{ rotate: 45 }}
            transition={{ duration: 0.2 }}
            className="text-neutral-300 dark:text-neutral-700
                       group-hover:text-neutral-900 dark:group-hover:text-neutral-100
                       transition-colors"
          >
            <IconArrowUpRight />
          </motion.span>
        </div>
      </div>

      <p className="text-sm leading-relaxed mb-6 text-neutral-500 dark:text-neutral-400">
        {project.description}
      </p>

     
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full
                       bg-neutral-200 dark:bg-neutral-800
                       text-neutral-600 dark:text-neutral-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}


export function SectionProjects({ t }) {
  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-8 md:px-16 lg:px-24"
    >
      <FadeSection>
        
        <motion.div variants={fadeInUp} className="mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-2
                        text-neutral-400 dark:text-neutral-500">
            {t.projects.subtitle}
          </p>
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight
                       text-neutral-900 dark:text-neutral-50"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {t.projects.title}
          </h2>
        </motion.div>

        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.projects.items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </FadeSection>
    </section>
  );
}