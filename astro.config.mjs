import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  compressHTML: true, // keep pre-v7 whitespace rules
  vite: {
    plugins: [tailwindcss()],
    // Native file events are unreliable on some machines; poll so edits show up in dev
    server: { watch: { usePolling: true, interval: 500 } },
  },
});
