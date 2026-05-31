import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://back-dev-el3asher.penta-k.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});