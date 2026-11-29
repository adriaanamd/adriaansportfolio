import react from "@vitejs/plugin-react"
import path from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./portfolio-frontend/src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./portfolio-tests/setup/vitest.setup.ts"],
    include: ["portfolio-tests/**/*.test.{ts,tsx}"],
    exclude: [
      "node_modules",
      ".vercel",
      ".tanstack",
      "dist",
      "portfolio-frontend/.vercel",
      "portfolio-frontend/.tanstack",
      "portfolio-frontend/dist",
    ],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["portfolio-frontend/src/**/*.{ts,tsx}"],
      exclude: [
        "portfolio-frontend/src/routeTree.gen.ts",
        "portfolio-frontend/src/vite-env.d.ts",
      ],
    },
  },
})
