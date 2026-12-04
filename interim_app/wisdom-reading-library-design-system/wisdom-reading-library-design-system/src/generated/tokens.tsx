/* GENERATED FROM tokens.json -- DO NOT EDIT. Run scripts/build-tokens.mjs. */
// Portable design tokens (colors as hex). Web consumes the theme via
// src/index.css; mobile (Expo) and any other platform import this object so the
// whole product shares one source of truth.
export const tokens = {
  "color": {
    "light": {
      "background": "#f7f4ed",
      "foreground": "#223932",
      "border": "#dfd9cd",
      "card": "#fcfbf8",
      "cardForeground": "#223932",
      "popover": "#fcfbf8",
      "popoverForeground": "#223932",
      "primary": "#223f36",
      "primaryForeground": "#f2eee3",
      "secondary": "#ebe4d5",
      "secondaryForeground": "#223f36",
      "muted": "#efebe1",
      "mutedForeground": "#637972",
      "accent": "#e8bc68",
      "accentForeground": "#223f36",
      "destructive": "#ba352c",
      "destructiveForeground": "#fcfbf8",
      "input": "#d3cbbb",
      "ring": "#223f36",
      "chart1": "#223f36",
      "chart2": "#e8bc68",
      "chart3": "#cf8b4f",
      "chart4": "#548c87",
      "chart5": "#ba352c",
      "sidebar": "#223f36",
      "sidebarForeground": "#f2eee3",
      "sidebarBorder": "#36544a",
      "sidebarPrimary": "#e8bc68",
      "sidebarPrimaryForeground": "#223f36",
      "sidebarAccent": "#305046",
      "sidebarAccentForeground": "#f2eee3",
      "sidebarRing": "#e8bc68"
    },
    "dark": {
      "background": "#172621",
      "foreground": "#f2eee3",
      "border": "#3b544c",
      "card": "#1f322c",
      "cardForeground": "#f2eee3",
      "popover": "#1f322c",
      "popoverForeground": "#f2eee3",
      "primary": "#e8bc68",
      "primaryForeground": "#172621",
      "secondary": "#2f463f",
      "secondaryForeground": "#f2eee3",
      "muted": "#2e423c",
      "mutedForeground": "#bab3a0",
      "accent": "#e8bc68",
      "accentForeground": "#172621",
      "destructive": "#d5564d",
      "destructiveForeground": "#172621",
      "input": "#48655c",
      "ring": "#e8bc68",
      "chart1": "#e8bc68",
      "chart2": "#5bae94",
      "chart3": "#d59a67",
      "chart4": "#70a9a3",
      "chart5": "#d5564d",
      "sidebar": "#101e19",
      "sidebarForeground": "#f2eee3",
      "sidebarBorder": "#2a3c36",
      "sidebarPrimary": "#e8bc68",
      "sidebarPrimaryForeground": "#172621",
      "sidebarAccent": "#243832",
      "sidebarAccentForeground": "#f2eee3",
      "sidebarRing": "#e8bc68"
    }
  },
  "fontFamily": {
    "sans": [
      "DM Sans",
      "sans-serif"
    ],
    "serif": [
      "Newsreader",
      "Georgia",
      "serif"
    ],
    "mono": [
      "DM Mono",
      "monospace"
    ]
  },
  "radius": "0.5rem",
  "spacing": "0.25rem"
} as const;

export type Tokens = typeof tokens;
export default tokens;
