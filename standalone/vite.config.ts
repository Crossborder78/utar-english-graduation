import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root,
  base: "/",
  plugins: [react()],
  build: {
    outDir: path.resolve(root, "../standalone-dist/public"),
    emptyOutDir: true,
    sourcemap: false,
    target: "es2022",
  },
});
