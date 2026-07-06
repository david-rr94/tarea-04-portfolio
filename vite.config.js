import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/nombre-del-proyecto/",

  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      "@assets": resolve(__dirname, "src/assets"),
      "@scss": resolve(__dirname, "src/scss"),
      "@js": resolve(__dirname, "src/js"),
    },
  },

  server: {
    open: true,
  },
});
