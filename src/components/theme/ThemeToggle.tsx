"use client";

import { useEffect, useRef, useState } from "react";

import { THEME_STORAGE_KEY } from "@/lib/theme-storage-key";

import styles from "./theme-toggle.module.css";

export type ThemeChoice = "system" | "light" | "dark";

function getPreferredTheme(): ThemeChoice {
  if (typeof window === "undefined") return "system";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return "system";
}

function applyTheme(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", choice);
  }
}

export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      const next = getPreferredTheme();
      setChoice(next);
      applyTheme(next);
      return;
    }

    applyTheme(choice);
    if (choice === "system") {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, choice);
    }
  }, [choice]);

  return (
    <div className={styles.group} role="group" aria-label="Color theme">
      {(
        [
          { id: "system" as const, label: "System" },
          { id: "light" as const, label: "Light" },
          { id: "dark" as const, label: "Dark" },
        ] as const
      ).map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={styles.toggle}
          data-active={choice === opt.id}
          onClick={() => setChoice(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
