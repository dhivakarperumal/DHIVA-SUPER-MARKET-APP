/** @type {import('tailwindcss').Config} */
const appColors = require("./src/theme/colors.json");

module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: appColors.primary,
          light: appColors.primaryLight,
          dark: appColors.primaryDark,
          deep: appColors.primaryDeep,
        },
        secondary: {
          DEFAULT: appColors.secondary,
          light: appColors.secondaryLight,
          dark: appColors.secondaryDark,
        },
        accent: appColors.accent,
        hover: appColors.hover,
        success: appColors.success,
        warning: appColors.warning,
        danger: appColors.danger,
        info: appColors.info,
        background: {
          DEFAULT: appColors.background,
          soft: appColors.backgroundSoft,
          warm: appColors.backgroundWarm,
          paper: appColors.backgroundPaper,
        },
        surface: appColors.surface,
        border: {
          DEFAULT: appColors.border,
          strong: appColors.borderStrong,
        },
        muted: {
          DEFAULT: appColors.muted,
          light: appColors.mutedLight,
          alt: appColors.mutedAlt,
        },
        text: {
          DEFAULT: appColors.text,
          light: appColors.textLight,
          strong: appColors.textStrong,
        },
        green: appColors.green,
      },
      fontFamily: {
        merriweather: ['Merriweather', 'serif'],
      }
    },
  },
  plugins: [],
}