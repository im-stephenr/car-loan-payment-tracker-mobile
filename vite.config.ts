import { defineConfig } from "vite";
import { resolve } from "path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "./",
  root: "src",
  plugins: [tailwindcss(), vue()],
  build: {
    outDir: "../dist",
    minify: false,
    emptyOutDir: true,
    // Only needed if you are building multi-page app (Plain Capacitor.js) but since we are using vue, this is no longer needed
    // rollupOptions: {
    //   input: {
    //     main: resolve(__dirname, "src/index.html"),
    //     nested: resolve(__dirname, "src/car_loan_details.html"),
    //   },
    // },
  },
});
