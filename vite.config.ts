import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Split vendor libraries into separate chunks
          if (id.includes("@tanstack/react-query")) {
            return "vendor-query";
          }
          if (id.includes("@libsql/client")) {
            return "vendor-db";
          }
          if (id.includes("@react-email/")) {
            return "vendor-email";
          }
          if (
            id.includes("dompurify") ||
            id.includes("handlebars") ||
            id.includes("nanoid")
          ) {
            return "vendor-utils";
          }
          // Split Recharts into smaller chunks
          if (id.includes("recharts")) {
            if (id.includes("recharts/es6")) {
              return "vendor-charts-core";
            }
            return "vendor-charts";
          }
          // Split React and ReactDOM into vendor chunk
          if (id.includes("react") || id.includes("react-dom")) {
            return "vendor-react";
          }
          // Other node_modules go to vendor
          if (id.includes("node_modules")) {
            return "vendor";
          }
        },
        chunkFileNames: (_chunkInfo) => {
          return `assets/[name]-[hash].js`;
        },
      },
    },
    chunkSizeWarningLimit: 600, // Increase limit for charts
  },
});
