import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  ssr: {
    noExternal: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  assetsInclude: [
    "**/*.JPG",
    "**/*.jpg",
    "**/*.PNG",
    "**/*.png",
    "**/*.JPEG",
    "**/*.jpeg",
    "**/*.MP4",
    "**/*.mp4",
    "**/*.WEBM",
    "**/*.webm",
  ],
}));
