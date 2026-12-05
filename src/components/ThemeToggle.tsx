"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import Icon from "./Icon";
import styles from "./ThemeToggle.module.css";

/**
 * Accessible light/dark toggle. The icon only renders after mount to avoid a
 * server/client mismatch (the inline boot script already set the theme).
 */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      {mounted && (
        <span className={styles.icon} key={theme}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
        </span>
      )}
    </button>
  );
}