// vite.config.js
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue"; // Import the Vue plugin
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [vue(), tailwindcss()],
});
