import { defineConfig, presetAttributify, presetIcons, presetTypography, presetUno, presetWebFonts, transformerDirectives, transformerVariantGroup } from "unocss";

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.5,
      warn: true,
      collections: {
        logos: () => import("@iconify-json/logos/icons.json").then((i) => i.default),
        devicon: () => import("@iconify-json/devicon/icons.json").then((i) => i.default),
        thesvg: () => import("@iconify-json/thesvg/icons.json").then((i) => i.default),
      },
    }),
    presetTypography(),
    presetWebFonts({
      fonts: {
        sans: "Sora:400,500,600,700",
  display: "Newsreader:500,600,700",
        mono: "IBM Plex Mono:400,500,600",
      },
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      brand: {
        DEFAULT: "#f43f5e",
        50: "#FFFFFF",
        100: "#FEF8F8",
        200: "#FBD3D6",
        300: "#F8A9B1",
        400: "#F67A89",
        500: "#F43F5E",
        600: "#CC2446",
        700: "#981832",
        800: "#6B0E20",
        900: "#410510",
        950: "#2E0309",
      },
    },
  },
  shortcuts: {
    btn: "px-4 py-2 rounded border transition-all duration-200",
    "btn-ghost": "btn border-transparent hover:border-brand hover:text-brand",
    prose: "prose prose-gray dark:prose-invert max-w-none",
  },
});
