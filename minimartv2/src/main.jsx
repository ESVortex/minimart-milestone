import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { ConfigProvider, theme as antdTheme } from "antd";
import App from "./App.jsx";
import "antd/dist/reset.css";

const primary = "#1976d2"; // match both libraries

const muiTheme = createTheme({
  palette: { primary: { main: primary } },
});

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <ConfigProvider
        theme={{
          token: { colorPrimary: primary },
          algorithm: antdTheme.defaultAlgorithm,
        }}
      >
        <App />
      </ConfigProvider>
    </ThemeProvider>
  </BrowserRouter>
);
