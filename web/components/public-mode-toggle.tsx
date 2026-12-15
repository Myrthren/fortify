"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Mode = "dark" | "light";
const STORAGE_KEY = "fortify-public-mode";

export function PublicModeToggle() {
  const [mode, setMode] = useState<Mode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const next: Mode = saved === "light" ? "light" : "dark";
    setMode(next);
    document.querySelectorAll<HTMLElement>(".premium-public").forEach((page) => {
      page.dataset.publicMode = next;
    });
  }, []);

  function switchMode() {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.querySelectorAll<HTMLElement>(".premium-public").forEach((page) => {
      page.dataset.publicMode = next;
    });
  }

  return (
    <button className="public-mode-toggle" type="button" onClick={switchMode}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
      {mode === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}
