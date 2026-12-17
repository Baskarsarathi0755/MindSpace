
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  devtools: {
    apply: "serve",
  },

  plugins: [react()],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
            {
              name: "firebase-vendor",
              test: /node_modules\/@firebase\/|node_modules\/firebase\//,
            },
            {
              name: "router-vendor",
              test: /node_modules\/react-router/,
            },
          ],
        },
      },
    },
  },
});
