import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) return "vendor";
          if (id.includes("/src/data/bank")) return "question-banks";
          if (id.includes("/src/data/modules") || id.includes("/src/data/studyModules")) return "study-modules";
        }
      }
    }
  }
});
