import { sentryVitePlugin } from "@sentry/vite-plugin";
// Plugins
import { defineConfig } from "vitest/config";

import vue from "@vitejs/plugin-vue";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
import ViteFonts from "unplugin-fonts/vite";
import viteCompression from "vite-plugin-compression";
import svgLoader from 'vite-svg-loader'

import { fileURLToPath, URL } from "node:url";

// https://vitejs.dev/config/
export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    deps: {
      inline: ["vuetify"],
    },
    setupFiles: ["src/plugins/vuetify.ts"], // Adjust this path as needed
  },

  plugins: [vue({
    template: { transformAssetUrls },
  }), // https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vite-plugin
  svgLoader(),
  vuetify({
    autoImport: true,
  }),
  ViteFonts({
    google: {
      families: [
        {
          name: "Roboto",
          styles: "wght@100;300;400;500;700;900",
        },
      ],
    },
  }),
  viteCompression(),
  // sentryVitePlugin({
  //   org: "1066-dc",
  //   project: "javascript-vue"
  // })
  ],
  define: { "process.env": {} },

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
    extensions: [".ts", ".js", ".json", ".jsx", ".mjs", ".tsx", ".vue"],
  },

  server: {
    port: 3000,
  },

  // build: {
  //   sourcemap: true
  // }
});