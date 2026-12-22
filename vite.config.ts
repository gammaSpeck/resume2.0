// Plugins
import Components from "unplugin-vue-components/vite";
import Vue from "@vitejs/plugin-vue";
import Vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
import vueDevTools from "vite-plugin-vue-devtools";

// Utilities
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

// Set by scripts/generate-pdf.js to keep the devtools overlay out of the PDF.
const isPdfGen = process.env.VITE_PDF_GEN === "true";

export default defineConfig({
  plugins: [
    Vue({ template: { transformAssetUrls } }),
    ...(isPdfGen ? [] : [vueDevTools()]),
    // https://github.com/vuetifyjs/vuetify-loader/tree/master/packages/vite-plugin#readme
    Vuetify(),
    Components()
  ],
  define: { "process.env": {} },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    },
    extensions: [".js", ".json", ".jsx", ".mjs", ".ts", ".tsx", ".vue"]
  },
  server: {
    host: true,
    port: 3000
  }
});
