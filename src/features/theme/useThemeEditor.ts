import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { getThemeVariables, type ThemeConfig, type ThemeMode, type ThemeToken } from "./model";
import { createPreset, findPresetId, type PresetId } from "./templates";
import { loadTheme, loadThemeMode, saveTheme, saveThemeMode } from "./storage";

export function useThemeEditor() {
  const [theme, setTheme] = useState(loadTheme);
  const [mode, setActiveMode] = useState(loadThemeMode);
  const latest = useRef(theme);
  const overrides = theme.overrides[mode];

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");
    const variables = Object.entries(getThemeVariables(overrides));
    for (const [name, value] of variables) root.style.setProperty(name, value);
    return () => {
      for (const [name] of variables) root.style.removeProperty(name);
    };
  }, [mode, overrides]);

  const importTheme = useCallback((next: ThemeConfig) => {
    if (latest.current === next) return;
    latest.current = next;
    setTheme(next);
    saveTheme(next);
  }, []);

  function setMode(next: ThemeMode) {
    setActiveMode(next);
    saveThemeMode(next);
  }

  const setToken = useCallback((token: ThemeToken, value?: string) => {
    const current = latest.current;
    if (current.overrides[mode][token] === value) return;
    const next = { ...current.overrides[mode] };
    if (value === undefined) delete next[token];
    else next[token] = value;
    importTheme({ ...current, overrides: { ...current.overrides, [mode]: next } });
  }, [mode, importTheme]);

  return {
    theme, mode, setMode, setToken, importTheme,
    selectedPreset: findPresetId(theme),
    applyPreset: (preset: PresetId) => importTheme(createPreset(preset)),
  };
}
