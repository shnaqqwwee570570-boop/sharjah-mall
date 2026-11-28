import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  root: path.resolve(projectRoot, "client"),
  resolve: {
    alias: {
      "@": path.resolve(projectRoot, "client/src"),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: path.resolve(projectRoot, "dist"),
    emptyOutDir: true,
  },
});
