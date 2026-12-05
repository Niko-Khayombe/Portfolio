import { existsSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

function normalizeSiteUrl(value) {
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

const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL);
const dist = resolve("dist");

if (!existsSync(dist)) {
  throw new Error("The dist directory does not exist. Run the Vite build first.");
}

if (siteUrl) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
  </url>
</urlset>
`;

  writeFileSync(resolve(dist, "sitemap.xml"), sitemap);
  writeFileSync(
    resolve(dist, "robots.txt"),
    `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`,
  );

  console.log("SEO sitemap generated for:", siteUrl);
} else {
  rmSync(resolve(dist, "sitemap.xml"), { force: true });

  writeFileSync(
    resolve(dist, "robots.txt"),
    "User-agent: *\nAllow: /\n",
  );

  console.log(
    "No VITE_SITE_URL configured. Sitemap omitted and canonical metadata disabled.",
  );
}
