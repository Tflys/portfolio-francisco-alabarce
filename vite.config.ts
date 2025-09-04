import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(path.dirname(new URL(import.meta.url).pathname), "./src"), // Ahora puedes importar con @
    },
  },
  server: {
    port: 3000,  // Arranca en http://localhost:3000
    open: true,  // Abre el navegador automáticamente
  },
});
