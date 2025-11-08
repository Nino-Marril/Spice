import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// 🎨 Color design tokens
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#f4f1ee",
          200: "#e1dcd5",
          300: "#cec7bb",
          400: "#b9b0a0",
          500: "#a69b87",
          600: "#857b6b",
          700: "#655c50",
          800: "#453d36",
          900: "#241f1d",
        },
        primary: {
          100: "#fce8d5",
          200: "#f7c9a1",
          300: "#f0a96d",
          400: "#e98a3a",
          500: "#d7741f",
          600: "#ac5d19",
          700: "#814514",
          800: "#562e0e",
          900: "#2b1707",
        },
        greenAccent: {
          100: "#eaf3e0",
          200: "#cfe0b3",
          300: "#b4cd85",
          400: "#99ba58",
          500: "#7fa72b",
          600: "#658622",
          700: "#4b651a",
          800: "#324411",
          900: "#192209",
        },
        redAccent: {
          100: "#fde4dc",
          200: "#fbbba3",
          300: "#f9926b",
          400: "#f76832",
          500: "#e54d19",
          600: "#b93e14",
          700: "#8c2e0f",
          800: "#601f0a",
          900: "#331005",
        },
        blueAccent: {
          100: "#e4eaf1",
          200: "#c3cedf",
          300: "#a1b2cd",
          400: "#8096bb",
          500: "#5e7aa9",
          600: "#4b6287",
          700: "#384a65",
          800: "#263243",
          900: "#131a22",
        },
      }
    : {
        grey: {
          100: "#141414",
          200: "#292929",
          300: "#3d3d3d",
          400: "#525252",
          500: "#666666",
          600: "#858585",
          700: "#a3a3a3",
          800: "#c2c2c2",
          900: "#e0e0e0",
        },
        primary: {
          100: "#f2f0f0", // light background
          200: "#d0d1d5",
          300: "#a1a4ab",
          400: "#727681",
          500: "#141b2d", // main text color
          600: "#1F2A40",
          700: "#101624",
          800: "#080b12",
          900: "#040509",
        },
        greenAccent: {
          100: "#dbf5ee",
          200: "#b7ebde",
          300: "#94e2cd",
          400: "#70d8bd",
          500: "#4cceac",
          600: "#3da58a",
          700: "#2e7c67",
          800: "#1e5245",
          900: "#0f2922",
        },
        redAccent: {
          100: "#f8dcdb",
          200: "#f1b9b7",
          300: "#e99592",
          400: "#e2726e",
          500: "#db4f4a",
          600: "#af3f3b",
          700: "#832f2c",
          800: "#58201e",
          900: "#2c100f",
        },
        blueAccent: {
          100: "#e1e2fe",
          200: "#c3c6fd",
          300: "#a4a9fc",
          400: "#868dfb",
          500: "#6870fa",
          600: "#535ac8",
          700: "#3e4396",
          800: "#2a2d64",
          900: "#151632",
        },
      }),
});

// 🌈 MUI theme settings
export const themeSettings = (mode) => {
  const colors = tokens(mode);

  return {
    palette: {
      mode,
      ...(mode === "dark"
        ? {
            // Dark mode palette
            primary: { main: colors.primary[500] },
            secondary: { main: colors.greenAccent[500] },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[900],
              paper: colors.primary[800],
            },
            text: {
              primary: colors.grey[100],
              secondary: colors.grey[300],
            },
          }
        : {
            // Light mode palette
            primary: { main: colors.primary[500] },
            secondary: { main: colors.greenAccent[500] },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#fcfcfc",
              paper: colors.grey[100],
            },
            text: {
              primary: colors.grey[900],
              secondary: colors.grey[700],
            },
          }),
    },
    typography: {
      fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
      fontSize: 12,
      h1: { fontSize: 40 },
      h2: { fontSize: 32 },
      h3: { fontSize: 24 },
      h4: { fontSize: 20 },
      h5: { fontSize: 16 },
      h6: { fontSize: 14 },
    },
  };
};

// 🌗 Context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

// 🌐 Custom hook to toggle mode
export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return [theme, colorMode];
};
