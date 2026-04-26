import React from "react";
import { IconMenu, IconSun, IconMoon } from "./Icons";


export function TopBar({ dark, onOpenMenu, onToggleDark }) {
  return (
    <div
      className="md:hidden fixed top-0 left-0 right-0 h-14 z-30
                 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md
                 border-b border-neutral-200 dark:border-neutral-800
                 flex items-center justify-between px-4
                 transition-colors duration-300"
    >
      <button
        onClick={onOpenMenu}
        className="p-1.5 text-neutral-700 dark:text-neutral-300"
        aria-label="Abrir menu"
      >
        <IconMenu />
      </button>

      <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
        Giovanni Nunes
      </span>

      <button
        onClick={onToggleDark}
        className="p-1.5 text-neutral-500 dark:text-neutral-400"
        aria-label="Alternar modo escuro"
      >
        {dark ? <IconSun /> : <IconMoon />}
      </button>
    </div>
  );
}