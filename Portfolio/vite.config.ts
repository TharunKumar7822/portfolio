import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    preset: "node-server",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    server: {
      allowedHosts: ["tharuns-portfolio.onrender.com", ".onrender.com"],
    },
    preview: {
      allowedHosts: ["tharuns-portfolio.onrender.com", ".onrender.com"],
    },
  },
});