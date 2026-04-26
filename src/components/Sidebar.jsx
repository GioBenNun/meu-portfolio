import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconHome, IconGrid, IconUser, IconMail,
  IconSun, IconMoon, IconClose, IconChevron,
} from "./Icons";
import { sidebarDesktop, sidebarMobile, overlayVariants } from "../data/animations";


function NavItem({ icon, label, isActive, showLabel, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 3 }}
      whileTap={{ scale: 0.97 }}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
        transition-colors duration-200
        ${isActive
          ? "bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900"
          : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100"
        }
      `}
    >
      <span className="flex-shrink-0">{icon}</span>
      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.15 }}
            className="whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}


function ControlItem({ icon, label, showLabel, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 3 }}
      whileTap={{ scale: 0.97 }}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors duration-200"
    >
      <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">{icon}</span>
      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}


function SidebarInner({ t, dark, lang, activeSection, showLabel, onNavClick, onToggleDark, onToggleLang }) {
  const navItems = [
    { id: "home",     label: t.nav.home,     icon: <IconHome /> },
    { id: "projects", label: t.nav.projects, icon: <IconGrid /> },
    { id: "about",    label: t.nav.about,    icon: <IconUser /> },
    { id: "contact",  label: t.nav.contact,  icon: <IconMail /> },
  ];

  return (
    <div className="flex flex-col h-full py-8 px-3">
      
      <div className="mb-10 px-2 overflow-hidden cursor-pointer" onClick={() => onNavClick("home")}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex-shrink-0 rounded-lg bg-neutral-900 dark:bg-white flex items-center justify-center">
            <span className="text-white dark:text-neutral-900 font-bold text-sm tracking-tight">GB</span>
          </div>
          <AnimatePresence>
            {showLabel && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 whitespace-nowrap"
              >
                Giovanni Nunes
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeSection === item.id}
            showLabel={showLabel}
            onClick={() => onNavClick(item.id)}
          />
        ))}
      </nav>

      
      <div className="space-y-1 pt-4 border-t border-neutral-200 dark:border-neutral-800">
        <ControlItem
          icon={dark ? <IconSun /> : <IconMoon />}
          label={dark ? "Light Mode" : "Dark Mode"}
          showLabel={showLabel}
          onClick={onToggleDark}
        />
        <ControlItem
          icon={
            <span className="text-xs font-bold tracking-wider">
              {lang === "pt" ? "EN" : "PT"}
            </span>
          }
          label={lang === "pt" ? "English" : "Português"}
          showLabel={showLabel}
          onClick={onToggleLang}
        />
      </div>
    </div>
  );
}


export function Sidebar({
  t, dark, lang,
  expanded, mobileOpen, activeSection,
  onNavClick, onToggleDark, onToggleLang,
  onToggleExpand, onCloseMobile,
}) {
  const innerProps = { t, dark, lang, activeSection, onNavClick, onToggleDark, onToggleLang };

  return (
    <>
    
      <motion.aside
        variants={sidebarDesktop}
        animate={expanded ? "expanded" : "collapsed"}
        className="hidden md:flex flex-col fixed left-0 top-0 h-full z-40
                   bg-neutral-50 dark:bg-neutral-900
                   border-r border-neutral-200 dark:border-neutral-800
                   overflow-hidden"
      >
        
        <button
          onClick={onToggleExpand}
          className="absolute top-4 right-3 p-1.5 rounded-md
                     text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100
                     hover:bg-neutral-200 dark:hover:bg-neutral-800
                     transition-colors"
        >
          <IconChevron direction={expanded ? "left" : "right"} />
        </button>

        <SidebarInner {...innerProps} showLabel={expanded} />
      </motion.aside>

      
      <AnimatePresence>
        {mobileOpen && (
          <>
           
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={onCloseMobile}
              className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />

            
            <motion.aside
              key="drawer"
              variants={sidebarMobile}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden fixed left-0 top-0 h-full w-64 z-50
                         bg-neutral-50 dark:bg-neutral-900
                         border-r border-neutral-200 dark:border-neutral-800"
            >
              <button
                onClick={onCloseMobile}
                className="absolute top-4 right-4 p-1.5 rounded-md
                           text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100
                           hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
              >
                <IconClose />
              </button>
              <SidebarInner {...innerProps} showLabel />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}