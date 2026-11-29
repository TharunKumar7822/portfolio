import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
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