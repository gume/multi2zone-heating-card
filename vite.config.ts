import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/multi2zone-heating-card.ts",
      formats: ["es"],
      fileName: () => "multi2zone-heating-card.js",
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});
