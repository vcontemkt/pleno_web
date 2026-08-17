import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Required for the project URL: https://vcontemkt.github.io/pleno_web/
  base: "/pleno_web/",
  root: "client",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  preview: {
    allowedHosts: true,
  },
  plugins: [react(), tailwindcss()],
});
