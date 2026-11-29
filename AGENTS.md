# HeroUI Theme Studio

Unofficial theme generator for HeroUI v3. Keep the name and descriptor in the header, metadata and README.

- Use React, Vite, TypeScript, free HeroUI React v3 and Tailwind v4. Keep the Components and Native page compositions explicit in `src/pages`. Use ordinary CSS for layout and Tailwind for straightforward utilities. Keep preview styling on HeroUI's public APIs.
- Add a component, wrapper or hook when it has a clear responsibility and makes its callers easier to read. Keep example state local. Optimize measured costs and rely on the browser for layout, focus and anchors.
- Check the installed React and Native styles and `.heroui-docs/react` before changing tokens or APIs. Use official documentation when a local page is unavailable.
- Keep editable tokens in `src/features/theme/model.ts`. Store overrides by mode and preserve older saved themes. A reset drops an override. Keep validation in the import and persistence paths, apply approved variables at the document root and export the active platform's format.
- Keep Expo Web isolated and use real HeroUI Native components. Retain the source and origin checks on both sides of the message bridge.
- Use Graphify for dependency questions and cross-check current source. Refresh the local graph after structural changes. Run `npm run typecheck`, `npm test` and `npm run build` before shipping. Verify changed layouts and workflows in a browser.
