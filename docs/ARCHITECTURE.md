# Architecture

`src/main.tsx` mounts the Vite app. `src/app/App.tsx` owns URL-based preview navigation and the import and export dialogs. It loads each preview on demand. Each file in `src/pages` composes an editor and preview directly, and Components includes its own index.

| Location | Responsibility |
|---|---|
| `src/app` | Shell, navigation and shared CSS |
| `src/pages` | Components and Native page compositions |
| `src/features/theme` | Editor controls, model, storage and platform CSS |
| `src/features/native` | Browser simulator and the separate Expo Web runtime |

The Web app uses React, TypeScript and Vite with HeroUI React v3 and Tailwind v4. Expo Web uses HeroUI Native and Uniwind.

## Theme

`src/features/theme/useThemeEditor.ts` holds the current theme and mode. Edits save synchronously through `storage.ts`, which reads saved versions 3 through 8. Overrides for the active mode go on the document root so HeroUI overlays and portals inherit them. The catalogue samples keep their own state.

`model.ts` defines the editable variables. Presets store overrides by mode. `import-css.ts` extracts allowlisted declarations from supported blocks and checks values through the browser. `export-css.ts` serializes the approved overrides for React or Native. The Native export leaves custom font loading to Expo and Uniwind.

## Layout and examples

`src/app/styles.css` imports Tailwind and HeroUI and holds the shared grid breakpoints, focus and scrollbar styles, and example settings animation. Components use Tailwind for their own layout and spacing. Examples use the installed HeroUI APIs and live in category folders under `src/pages/components/examples`. The gallery list also drives the index. Component anchors use browser navigation. An offline maintenance script derives the token reference lists from HeroUI docs and installed styles.

## Native

`src/features/native/NativeSimulator.tsx` mounts the Expo Web iframe when Native opens. The simulator scales the frame while preserving its logical viewport. Both applications check the origin and sender before handling theme messages. The runtime under `src/features/native/runtime` owns the Native components, Uniwind and its Metro build.

Use a dedicated page for a new preview. Share state or UI only where the responsibility is the same. Keep the native runtime and gallery out of the common navigation shell.
