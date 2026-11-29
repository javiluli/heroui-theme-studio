import { Button, Label, ListBox, Select } from "@heroui/react";
import { ClipboardPaste, Moon, RotateCcw, Sun } from "lucide-react";
import { TOKEN_GROUPS } from "../model";
import { templates } from "../templates";
import type { ThemeTemplate } from "../templates/types";
import type { useThemeEditor } from "../useThemeEditor";
import type { ThemePlatform } from "../export-css";
import { ColorControl } from "./ColorControl";
import { ThemeSettingsPanel } from "./ThemeSettingsPanel";

export function EditorPanel({ platform, editor, onImportCss }: {
  platform: ThemePlatform;
  editor: ReturnType<typeof useThemeEditor>;
  onImportCss: () => void;
}) {
  const { theme, mode, setMode, selectedPreset, applyPreset, setToken } = editor;
  const overrides = theme.overrides[mode];
  const nextMode = mode === "light" ? "dark" : "light";

  return (
    <aside
      className="theme-editor min-w-0 space-y-4 rounded-xl border border-separator bg-surface p-4 text-surface-foreground @3xl:sticky @3xl:top-4 @3xl:flex @3xl:max-h-[min(90dvh,calc(100dvh_-_7rem))] @3xl:flex-col"
      aria-labelledby="editor-heading"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="editor-heading" className="font-semibold">Theme editor</h2>
        <div className="flex shrink-0 items-center gap-1">
          <Button variant="ghost" size="sm" isIconOnly aria-label="Reset theme" onPress={() => applyPreset("default")}>
            <RotateCcw size={16} aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" isIconOnly aria-label="Import CSS" aria-haspopup="dialog" onPress={onImportCss}>
            <ClipboardPaste size={16} aria-hidden="true" />
          </Button>
          <Button variant="tertiary" size="sm" isIconOnly aria-label={`Switch to ${nextMode} mode`} onPress={() => setMode(nextMode)}>
            {mode === "light" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </Button>
        </div>
      </div>
      <Select
        fullWidth
        value={selectedPreset === "custom" ? null : selectedPreset}
        placeholder="Custom theme"
        onChange={(key) => {
          const preset = templates.find(({ name }) => name === key);
          if (preset) applyPreset(preset.name);
        }}
      >
        <Label>Theme preset</Label>
        <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
        <Select.Popover>
          <ListBox>
            {templates.map(({ name, label, value }: ThemeTemplate) => (
              <ListBox.Item key={name} id={name} textValue={label}>
                {value[mode].accent && (
                  <span className="size-3 shrink-0 rounded-sm border border-separator" style={{ backgroundColor: value[mode].accent }} aria-hidden="true" />
                )}
                {label}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
      <section
        aria-label="Theme settings"
        className="studio-scrollbar scrollbar max-h-52 space-y-5 overflow-auto overscroll-contain pe-1 @3xl:min-h-0 @3xl:max-h-none"
      >
        {TOKEN_GROUPS.map((group) => (
          <section className="space-y-2" key={group.title}>
            <h3 className="text-sm font-semibold">{group.title}</h3>
            <div className="grid grid-cols-2 gap-2">
              {group.tokens.filter((token) => platform === "web" || token !== "scrollbar-thumb").map((token) => (
                <ColorControl key={`${mode}-${token}`} token={token} value={overrides[token]} onChange={setToken} />
              ))}
            </div>
          </section>
        ))}
        <ThemeSettingsPanel overrides={overrides} mode={mode} onToken={setToken} />
        {platform === "native" && (
          <p className="text-xs text-muted">Configure individual font weights in your Expo app.</p>
        )}
      </section>
    </aside>
  );
}
