import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// One self-contained HTML file: fonts, brain mesh and code are inlined, so it opens offline from Finder.
export default defineConfig({ plugins: [react(), viteSingleFile()], build: { assetsInlineLimit: 100000000, chunkSizeWarningLimit: 6000 } });
