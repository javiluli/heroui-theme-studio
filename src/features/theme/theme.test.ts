import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseThemeCss } from "./import-css";
import { exportThemeCss } from "./export-css";
import { DEFAULT_THEME } from "./model";
import { loadTheme, loadThemeMode, saveTheme, saveThemeMode } from "./storage";

beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  // The browser handles CSS syntax. These tests exercise the import rules before that check.
  vi.stubGlobal("CSS", { supports: () => true });
});

afterEach(() => vi.unstubAllGlobals());

describe("theme CSS", () => {
  it("retains aliases and values in both platform formats", () => {
    const theme = parseThemeCss(`
      .light { --radius: 1.25rem; --accent: oklch(54% 0.2 271); }
      [data-theme="dark"] { --field-radius: calc(var(--radius) * 1.75); --accent: var(--primary); }
    `);
    expect(theme.overrides).toEqual({
      light: { radius: "1.25rem", accent: "oklch(54% 0.2 271)" },
      dark: { "field-radius": "calc(var(--radius) * 1.75)", accent: "var(--primary)" },
    });
    expect(parseThemeCss(exportThemeCss(theme, "web")).overrides).toEqual(theme.overrides);
    expect(parseThemeCss(exportThemeCss(theme, "native")).overrides).toEqual(theme.overrides);
  });

  it("filters rules and unknown variables and rejects unsafe values", () => {
    const theme = parseThemeCss(`
      body { --accent: red; background: url(https://example.org/image); }
      :root { --foreground: navy; --unknown: #FFFFFF; color: red; }
    `);
    expect(theme.overrides).toEqual({ light: { foreground: "navy" }, dark: { foreground: "navy" } });
    expect(() => parseThemeCss(".dark { --accent: var(--color, url(https://example.org/image)); }")).toThrow("Invalid CSS value");
    expect(() => parseThemeCss("body { --accent: red; }")).toThrow("No editable HeroUI variables");
  });

  it("exports only overrides supported by the selected platform", () => {
    const theme = parseThemeCss(".light { --font-sans: Georgia, serif; --scrollbar-thumb: #AABBCC; --accent: #112233; }");
    const css = exportThemeCss(theme, "native");
    expect(css).toContain("@variant light");
    expect(css).not.toContain("--font-sans:");
    expect(css).not.toContain("--scrollbar-thumb:");
    expect(exportThemeCss(DEFAULT_THEME)).not.toContain("--accent:");
  });
});

describe("saved themes", () => {
  it("preserves a legacy customization if the latest saved entry is unreadable", () => {
    localStorage.setItem("hero-theme-studio:theme:v8", "invalid");
    localStorage.setItem("hero-theme-studio:theme:v7", JSON.stringify({
      name: "Saved theme",
      palettes: { light: { accent: "oklch(0.6204 0.195 253.83)" }, dark: { accent: "#123456", scrollbar: "#778899" } },
      modeSettings: { dark: { radius: 14 } },
    }));
    expect(loadTheme()).toEqual({
      name: "Saved theme",
      overrides: { light: {}, dark: { accent: "#123456", "scrollbar-thumb": "#778899", radius: "14px" } },
    });
  });

  it("round-trips both modes and gives a saved reset priority over old customizations", () => {
    const theme = parseThemeCss('.light { --accent: #123456; } .dark { --radius: 4px; }');
    saveTheme(theme);
    saveThemeMode("light");
    expect(loadTheme()).toEqual(theme);
    expect(loadThemeMode()).toBe("light");
    saveTheme(DEFAULT_THEME);
    expect(loadTheme()).toEqual(DEFAULT_THEME);
  });
});
