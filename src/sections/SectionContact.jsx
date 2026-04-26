import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeSection } from "../components/FadeSection";
import { IconGithub, IconLinkedin, IconMail, IconArrow } from "../components/Icons";
import { fadeInUp } from "../data/animations";


export function SectionContact({ t }) {
  const [formSent, setFormSent] = useState(false);
  const [sending, setSending] = useState(false);

 
  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setFormSent(true);
    }, 1800);
  };

  const socials = [
    { icon: <IconGithub />,   label: "GitHub",   href: "https://github.com/giobennun" },
    { icon: <IconLinkedin />, label: "LinkedIn", href: "https://www.linkedin.com/in/giovanni-benevenute-8b4243277/" },
    { icon: <IconMail />,     label: "Email",    href: "mailto:giovannibenevenute@yahoo.com.br" },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen py-24 px-8 md:px-16 lg:px-24"
    >
      <FadeSection>
        
        <motion.div variants={fadeInUp} className="mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-2
                        text-neutral-400 dark:text-neutral-500">
            {t.contact.subtitle}
          </p>
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight
                       text-neutral-900 dark:text-neutral-50"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {t.contact.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-4xl">
         
          <div>
            <motion.p
              variants={fadeInUp}
              className="text-base leading-relaxed mb-10
                         text-neutral-600 dark:text-neutral-400"
            >
              {t.contact.description}
            </motion.p>

            <motion.div variants={fadeInUp}>
              <p className="text-xs font-semibold tracking-widest uppercase mb-4
                            text-neutral-400">
                {t.contact.orContact}
              </p>

              <div className="flex gap-4">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                    className="p-3 rounded-xl transition-colors duration-200
                               border border-neutral-200 dark:border-neutral-800
                               text-neutral-500 dark:text-neutral-400
                               hover:text-neutral-900 dark:hover:text-neutral-100
                               hover:border-neutral-400 dark:hover:border-neutral-600"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

        
          <motion.div variants={fadeInUp}>
            <AnimatePresence mode="wait">
              {formSent ? (
                
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-64 gap-4 p-8
                             rounded-2xl text-center
                             border border-neutral-200 dark:border-neutral-800
                             bg-neutral-50 dark:bg-neutral-900"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl
                                  bg-neutral-900 dark:bg-neutral-100
                                  text-white dark:text-neutral-900">
                    ✓
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {t.contact.successMessage}
                  </p>
                </motion.div>
              ) : (
               
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <input
                    required
                    type="text"
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-xl
                               transition-colors duration-200
                               border border-neutral-200 dark:border-neutral-800
                               bg-transparent
                               text-neutral-900 dark:text-neutral-100
                               placeholder-neutral-400 dark:placeholder-neutral-600
                               focus:outline-none
                               focus:border-neutral-500 dark:focus:border-neutral-500"
                  />
                  <input
                    required
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-xl
                               transition-colors duration-200
                               border border-neutral-200 dark:border-neutral-800
                               bg-transparent
                               text-neutral-900 dark:text-neutral-100
                               placeholder-neutral-400 dark:placeholder-neutral-600
                               focus:outline-none
                               focus:border-neutral-500 dark:focus:border-neutral-500"
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-xl resize-none
                               transition-colors duration-200
                               border border-neutral-200 dark:border-neutral-800
                               bg-transparent
                               text-neutral-900 dark:text-neutral-100
                               placeholder-neutral-400 dark:placeholder-neutral-600
                               focus:outline-none
                               focus:border-neutral-500 dark:focus:border-neutral-500"
                  />

                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2
                               py-3 rounded-xl text-sm font-semibold
                               transition-colors duration-200
                               bg-neutral-900 dark:bg-neutral-100
                               text-white dark:text-neutral-900
                               hover:bg-neutral-700 dark:hover:bg-neutral-300
                               disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"
                                  strokeDasharray="60" strokeDashoffset="20" />
                        </svg>
                        {t.contact.sending}
                      </>
                    ) : (
                      <>{t.contact.send} <IconArrow /></>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </FadeSection>
    </section>
  );
}