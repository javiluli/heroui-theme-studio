import type { ReactNode } from "react";
import NativeSimulator from "../../features/native/NativeSimulator";
import type { ThemeConfig, ThemeMode } from "../../features/theme/model";

export default function NativePage({ editor, theme, mode }: {
  editor: ReactNode;
  theme: ThemeConfig;
  mode: ThemeMode;
}) {
  return (
    <div className="studio-grid mx-auto grid max-w-studio grid-cols-1 items-start gap-5 p-4">
      {editor}
      <main id="main-content" tabIndex={-1} className="min-w-0">
        <NativeSimulator theme={theme} mode={mode} />
      </main>
    </div>
  );
}
