/* eslint-disable no-undef */
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],

          "vendor-redux": ["@reduxjs/toolkit", "react-redux"],

          "vendor-motion": ["framer-motion"],
          "vendor-aos": ["aos"],

          "vendor-carousel": ["swiper", "react-multi-carousel"],

          "vendor-icons": ["react-icons"],

          // UI utilities
          "vendor-ui": ["lucide-react", "clsx", "tailwind-merge"],
        },
      },
    },
    chunkSizeWarningLimit: 600,

    cssMinify: true,

    minify: "esbuild",
    target: "es2015",
  },

  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "@reduxjs/toolkit",
      "react-redux",
    ],
  },
});
