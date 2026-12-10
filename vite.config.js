import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        personal: resolve(import.meta.dirname, "personal.html"),
        experience: resolve(import.meta.dirname, "skills-experience.html"),
        achievements: resolve(import.meta.dirname, "achievements.html"),
      },
    },
  },
});
