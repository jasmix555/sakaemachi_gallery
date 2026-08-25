import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Served from /archive/sakaemachi_gallery/ on the site — production build only.
  // Dev stays at root ("/") so its URLs need no prefix.
  // BASE_PATH env overrides it; Vercel serves from root, so "/" there.
  base:
    process.env.BASE_PATH ??
    (command === "build" && !process.env.VERCEL
      ? "/archive/sakaemachi_gallery/"
      : "/"),
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
