# Edwin Khayombe: Developer Portfolio

React + TypeScript + Vite + Tailwind CSS v4 portfolio with a Vercel serverless contact endpoint and a generated PDF CV.

## Run locally
```bash
cd ~/Projects/portfolio      # wherever you unzipped it
npm install
npm run dev                  # http://localhost:5173
```
The contact form calls `/api/contact`, which Vite does not serve. To test it locally use `npx vercel dev` (needs a free Vercel account), or deploy and test there. Without a configured key the form shows an honest error and never claims success.

## Edit your content
Everything lives in `src/data/content.json`: profile, skills, experience, education, certificates and projects.
- **Project links:** each project has `"repo": ""` and `"demo": ""`. Fill in a URL and the GitHub or Live demo button appears. Leave it empty and no button shows.
- **Screenshots:** projects use a placeholder (`src/components/ProjectVisual.tsx`). Swap in real images when you have them.
- **CV:** `npm run build` regenerates `public/Edwin-Khayombe-CV.pdf` from the same JSON. Run `npm run cv` to regenerate it on its own.

## Contact form setup (Resend)
1. Create a free account at resend.com and an API key.
2. Copy `.env.example` to `.env` and, on Vercel, add the same variables under Project Settings > Environment Variables:
   - `RESEND_API_KEY`: your key (server-side only)
   - `CONTACT_TO_EMAIL`: where messages arrive
   - `CONTACT_FROM_EMAIL`: `onboarding@resend.dev` until you verify your own domain

Resend's test sender can only deliver to the email that owns the account. Verify a domain to send elsewhere.

## Scripts
`npm run lint`, `npm run typecheck`, `npm run build`, `npm run preview`.

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel (framework: Vite), add the three environment variables, deploy. Then replace `YOUR-DOMAIN.com` in `public/robots.txt` and `public/sitemap.xml`, and use an absolute URL for `og:image` in `index.html`.

## Adding your photo and project screenshots
- **Photo:** put your image in `public/images/profile/` (portrait, about 640x800) and set `profile.photo.src` in `src/data/content.json`, e.g. `"/images/profile/edwin.jpg"`. Update `alt` if you like. Empty `src` shows a neutral placeholder.
- **Screenshots:** put real screenshots (about 1280x800 PNG or WebP) in `public/images/projects/` and list them per project, e.g. `"screenshots": [{ "src": "/images/projects/kwamadhe-1.webp", "alt": "KwaMadhe restaurant listing page" }]`. The first image is the main one; extra images appear as a gallery on the detail page. With none added, the card says "Screenshot coming soon".
