// Shared Tailwind theme (colours + fonts) so every prototype looks consistent.
// Colour values are taken from the live YBC theme:
//   ybc-2020/drupal/themes/custom/ybc/patterns/components/00-global/00-colours/_00-colours.scss
// Fonts: live site uses Malaga (licensed) for headings, Omnes (Adobe Fonts) for UI,
// Noto Serif / Noto Serif Hebrew for body + Yiddish. We use free Google stand-ins.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Short aliases used by shared components
        "ybc-gold": "#eeb111",       // gold-500
        "ybc-gold-dark": "#795300",  // brown-500
        "ybc-red": "#da1f26",        // red-500 (Donate)
        "ybc-red-dark": "#bd272b",   // red-600
        "ybc-brown": "#795300",      // brown-500
        "ybc-ink": "#1e1c19",        // black
        "ybc-bar": "#f6f7f3",        // grey-100 (header bar)
        "ybc-overlay": "#4a3413",    // brown-700

        // Full palette, same names as the Drupal theme
        gold: { 100: "#fdf5e1", 200: "#ffe4b8", 300: "#f8e0a0", 500: "#eeb111" },
        brown: { 100: "#dfe0d8", 500: "#795300", 700: "#4a3413", 900: "#483100" },
        teal: { 100: "#e8f5f6", 400: "#5d7072", 500: "#358185" },
        green: { 100: "#e1f1e9", 500: "#00893f" },
        blue: { 100: "#e9ebf4", 500: "#3e519e" },
        red: { 300: "#c75034", 400: "#f50c38", 500: "#da1f26", 600: "#bd272b", 700: "#8c2a1f" },
        "warm-grey": "#edeee6",
        grey: {
          100: "#f6f7f3", 200: "#ededed", 210: "#fbfbf9", 220: "#f1f2ea", 250: "#e4e7d7",
          300: "#dadbd7", 400: "#888383", 500: "#767676", 600: "#736e66", 650: "#65625d", 700: "#4a4845",
        },
      },
      fontFamily: {
        slab: ['"Zilla Slab"', '"Noto Serif Hebrew"', "Georgia", "serif"],   // stands in for Malaga
        sans: ['"Nunito Sans"', "system-ui", "sans-serif"],                 // stands in for Omnes
        serif: ['"Noto Serif"', "Georgia", "serif"],                         // same as live
        yiddish: ['"Noto Serif Hebrew"', "serif"],                           // same as live
      },
      screens: {
        // YBC breakpoints (subset)
        sm: "600px", md: "800px", lg: "1024px", xl: "1180px", "2xl": "1440px",
      },
    },
  },
};
