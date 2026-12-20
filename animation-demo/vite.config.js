import { defineConfig } from "vite";
import riot from "rollup-plugin-riot";

export default defineConfig({
  root: process.cwd(),
  plugins: [riot()],
  build: {
    outDir:
      "docs" /** https://vitejs.dev/config/build-options.html#build-outdir */,
    minify:
      "oxc" /** https://vite.dev/config/build-options.html#build-minify */,
    target:
      "esnext" /** https://vitejs.dev/config/build-options.html#build-target */,
  },
});
