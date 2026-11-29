# HeroUI Theme Studio

Unofficial theme generator for HeroUI v3

Edit colors, radii, borders and typography in light and dark modes. Start from a preset or paste an existing HeroUI theme. Check the result in **Components** or **Native**, then select **Export CSS** to copy or download the format for the selected platform.

HeroUI Default follows the installed libraries. Resetting a control restores its library value. The browser saves only overrides.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

Installation includes the Expo Web dependencies. The build writes the Web app and Expo preview to `dist/`.

Paste React exports after `@heroui/styles` or Native exports after `heroui-native/styles`. Load custom Native font weights in Expo and Uniwind.

See the [architecture guide](docs/ARCHITECTURE.md) and [project map](docs/PROJECT_MAP.md) for development.

## References

The workspace composition draws on [NextUI Theme Generator by xylish7](https://github.com/xylish7/nextui-theme-generator). Theme variables and components follow [HeroUI React](https://heroui.com/en/docs/react/getting-started/theming) and [HeroUI Native](https://heroui.com/en/docs/native/getting-started/theming).
