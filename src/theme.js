import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0077b6", // water blue
    },
    secondary: {
      main: "#00b4d8",
    },
    background: {
      default: "#f1f9ff",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial",
    h4: {
      fontWeight: 700,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 14,
  },
});

export default theme;
