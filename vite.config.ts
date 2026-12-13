import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Le service worker est enregistré à la main dans src/main.tsx (jamais dans l'app Android native).
      injectRegister: false,
      registerType: "autoUpdate",
      includeAssets: ["apple-touch-icon.png"],
      manifest: {
        name: "NOGAME MARKET",
        short_name: "NOGAME",
        description: "La marketplace haïtienne gratuite : produits, boutiques et messages.",
        lang: "fr",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#000000",
        theme_color: "#101827",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      workbox: {
        // Coquille de l'application seulement : les grosses images (hero-*.png) ne sont pas préchargées.
        globPatterns: ["**/*.{js,css,html,svg,woff2}"],
        navigateFallback: "/index.html",
        // Ne jamais intercepter les appels Supabase ni les fichiers du service worker.
        navigateFallbackDenylist: [/^\/sw\.js$/, /^\/workbox-/, /^\/manifest\.webmanifest$/],
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.destination === "image" && url.origin === self.location.origin,
            handler: "CacheFirst",
            options: { cacheName: "images", expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 } }
          }
        ]
      }
    })
  ]
});
