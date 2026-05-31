import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#004E8A", // bleu engineering POLYTEK
    },

    secondary: {
      main: "#A5CC39", // vert innovation
    },

    background: {
      default: "#0B0F14", // dark industriel plus moderne
      paper: "#111821",
    },

    text: {
      primary: "#ffffff",
      secondary: "rgba(255,255,255,0.7)",
    },
  },

  typography: {
    fontFamily: "Inter, sans-serif",

    h1: {
      fontSize: "5rem",
      fontWeight: 800,
      lineHeight: 1.1,
    },

    h2: {
      fontWeight: 700,
    },
  },

  shape: {
    borderRadius: 14,
  },
});