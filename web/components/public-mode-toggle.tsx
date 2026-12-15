"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { DEFAULT_SITE_THEME, isSiteTheme, SITE_THEMES, type SiteTheme } from "@/lib/site-theme";

const STORAGE_KEY = "fortify-public-mode";

function readMode(): SiteTheme {
  const { colorMode, defaultColorMode } = document.documentElement.dataset;
  if (isSiteTheme(colorMode)) return colorMode;
  return isSiteTheme(defaultColorMode) ? defaultColorMode : DEFAULT_SITE_THEME;
}

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, {
    attributes: true,
    attributeFilter: ["data-color-mode", "data-default-color-mode"],
  });

  function syncTabs(event: StorageEvent) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    if (isSiteTheme(event.newValue)) root.dataset.colorMode = event.newValue;
    else delete root.dataset.colorMode;
  }

  window.addEventListener("storage", syncTabs);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", syncTabs);
  };
}

function useMode() {
  return useSyncExternalStore(subscribe, readMode, () => DEFAULT_SITE_THEME);
}

function setMode(mode: SiteTheme) {
  document.documentElement.dataset.colorMode = mode;
  try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
}

export function PublicModeToggle() {
  const mode = useMode();
  const next = mode === "dark" ? "light" : "dark";

  return (
    <button className="public-mode-toggle" type="button" onClick={() => setMode(next)}
      aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {mode === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}

export function AppearanceSettings() {
  const mode = useMode();

  return (
    <fieldset className="card mb-8 p-5">
      <legend className="px-1 text-sm font-semibold">Appearance</legend>
      <p className="mb-4 text-sm text-text-muted">Choose the colour mode for this browser.</p>
      <div className="flex flex-wrap gap-3">
        {SITE_THEMES.map((option) => (
          <label key={option} className="appearance-option">
            <input type="radio" name="colour-mode" value={option} checked={mode === option}
              onChange={() => setMode(option)} />
            {option === "light" ? "Light" : "Dark"}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
