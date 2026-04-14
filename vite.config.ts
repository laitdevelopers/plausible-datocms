import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import basicSsl from "@vitejs/plugin-basic-ssl";
import mkcert from "vite-plugin-mkcert";

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), basicSsl(), mkcert()],
  server: {
    // 1. Allow DatoCMS to access the dev server
    cors: true,

    // 2. Ensure the port matches what you put in DatoCMS
    port: 5173,

    // 3. Optional: Helpful if you are using a proxy or custom domain
    allowedHosts: [".datocms.com", "localhost"],

    // 4. Required if your browser blocks HTTP iframes on HTTPS sites
    // See the "HTTPS" section below
    https: true,
  },
});
