import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import type { RequestListener } from "node:http";
import { createServer } from "./server";

function contactApiPlugin(): Plugin {
  return {
    name: "contact-api",
    apply: "serve",
    configureServer(server) {
      const api = createServer() as unknown as RequestListener;
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith("/api/")) api(req, res);
        else next();
      });
    },
  };
}

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: ["shreenda-architect.onrender.com"], // ✅ FIX (Render error solve)
    // Both build outputs are generated files; Windows may lock them during builds.
    watch: {
      ignored: ["**/dist/**"],
    },

    fs: {
      allow: ["./client", "./shared", "index.html"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },

  build: {
  outDir: "dist/spa",
  cssMinify: false,
},

  plugins: [react(), contactApiPlugin()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
});
