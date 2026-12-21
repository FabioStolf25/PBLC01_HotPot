import { createTheme } from "@mui/material/styles";

const commonSettings = {
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
 
};

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#e2cc0b" }, // yellow
    secondary: { main: "#ffffff" }, // white
    info: { main: "#2196f3" }, // blue
  },
  ...commonSettings,
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#e2cc0b" }, // yellow
    secondary: { main: "#000000" }, // black
    info: { main: "#90caf9" }, // light blue
  },
  ...commonSettings,
});
