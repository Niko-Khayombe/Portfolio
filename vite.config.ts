import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function normalizeSiteUrl(value?: string): string {
  if (!value) return "";

  try {
    const url = new URL(value.trim());

    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      return "";
    }

    return url.origin;
  } catch {
    return "";
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = normalizeSiteUrl(
    env.VITE_SITE_URL || process.env.VITE_SITE_URL,
  );

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "portfolio-seo-metadata",
        transformIndexHtml(html) {
          const metadata = siteUrl
            ? [
                `<link rel="canonical" href="${siteUrl}/" />`,
                `<meta property="og:url" content="${siteUrl}/" />`,
                `<meta property="og:image" content="${siteUrl}/og-image.svg" />`,
              ].join("\n    ")
            : "";

          return html.replace("<!-- SITE_URL_METADATA -->", metadata);
        },
      },
    ],
  };
});
