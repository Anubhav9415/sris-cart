import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Rewrites clean /internship routes to their static HTML entrypoints during dev and preview.
 */
function internshipStaticPlugin() {
  const internshipMiddleware = (req, _res, next) => {
    const rawUrl = req.url || "";
    const [pathname, search = ""] = rawUrl.split("?");
    const query = search ? `?${search}` : "";

    if (pathname === "/internship" || pathname === "/internship/") {
      req.url = `/internship/index.html${query}`;
    } else if (
      pathname === "/internship/internships" ||
      pathname === "/internship/internships/"
    ) {
      req.url = `/internship/internships.html${query}`;
    }
    next();
  };

  return {
    name: "internship-static-rewrite",
    configureServer(server) {
      server.middlewares.use(internshipMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(internshipMiddleware);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), internshipStaticPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("leaflet")) {
              return "vendor-leaflet";
            }
            if (id.includes("lucide-react")) {
              return "vendor-lucide";
            }
            return "vendor";
          }
        }
      }
    }
  }
});
