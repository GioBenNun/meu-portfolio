import React from "react";
import { useState } from "react";
import { useDarkMode } from "./hooks/useDarkMode";
import { useActiveSection } from "./hooks/useActiveSection";
import { translations } from "./data/translations";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { SectionHome } from "./sections/SectionHome";
import { SectionProjects } from "./sections/SectionProjects";
import { SectionAbout } from "./sections/SectionAbout";
import { SectionContact } from "./sections/SectionContact";

const SECTIONS = ["home", "projects", "about", "contact"];


export default function App() {
  const { dark, toggle: toggleDark } = useDarkMode();
  const [lang, setLang] = useState("pt");
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = useActiveSection(SECTIONS);
  const t = translations[lang];

  
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  
  const sidebarOffset = expanded ? 240 : 72;

  return (
   
    <div className="min-h-screen bg-white dark:bg-neutral-950 transition-colors duration-300">

    
      <Sidebar
        t={t}
        dark={dark}
        lang={lang}
        expanded={expanded}
        mobileOpen={mobileOpen}
        activeSection={activeSection}
        onNavClick={scrollTo}
        onToggleDark={toggleDark}
        onToggleLang={() => setLang((l) => (l === "pt" ? "en" : "pt"))}
        onToggleExpand={() => setExpanded((e) => !e)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <TopBar
        dark={dark}
        onOpenMenu={() => setMobileOpen(true)}
        onToggleDark={toggleDark}
      />

      <main
        className="transition-all duration-400"
        style={{ marginLeft: `${sidebarOffset}px` }}
      >

        <style>{`@media (max-width: 767px) { main { margin-left: 0 !important; } }`}</style>

        <SectionHome   t={t} onScrollTo={scrollTo} />
        <SectionProjects t={t} />
        <SectionAbout  t={t} />
        <SectionContact t={t} />


        <footer className="py-8 px-8 md:px-16 lg:px-24 border-t border-neutral-100 dark:border-neutral-900">
          <p className="text-xs text-neutral-400 dark:text-neutral-600">
            © {new Date().getFullYear()} Alex Moreira. {t.footer}
          </p>
        </footer>
      </main>
    </div>
  );
}