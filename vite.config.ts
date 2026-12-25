import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const pagesBase = process.env.GITHUB_PAGES === "true" ? "/MetalProdService/" : "/";

function prefixPublicAssets(): Plugin {
  return {
    name: "prefix-public-assets",
    transformIndexHtml(html) {
      if (pagesBase === "/") return html;
      return html
        .replaceAll('href="/favicon', `href="${pagesBase}favicon`)
        .replaceAll('content="/images/', `content="${pagesBase}images/`)
        .replaceAll('src="/images/', `src="${pagesBase}images/`);
    },
  };
}

export default defineConfig({
  base: pagesBase,
  plugins: [react(), tailwindcss(), prefixPublicAssets()],
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
  build: {
    target: "es2022",
    cssMinify: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-three": ["three"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
});
