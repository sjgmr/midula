# Midhula Farm Hut — Homepage

Responsive React + Vite + Tailwind CSS homepage for **Midhula Farm Hut**, an ornamental and edible fish breeding farm in Nooluvally, Chembuchira, Thrissur, Kerala.

> Submission entry for the ₹35,000 homepage design competition. Deadline: **January 1, 2027**.

## Tech

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `vite-plugin-singlefile` — the build inlines everything into a **single `dist/index.html`**, so it deploys anywhere as one file
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels)

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # → dist/index.html
npm run preview  # preview the production build
```

## Structure

```
src/
  App.tsx              # all page sections (hero, collection, features, story,
                       # order, pricing, guides, testimonials, community, contact)
  data/farmData.ts     # ALL business copy: contact details, fish collection,
                       # delivery steps, YouTube guides, social posts
  index.css            # theme tokens (lime `--color-volt`, dark `--color-ink`),
                       # fonts, scroll-reveal keyframes, reduced-motion handling
```

## Updating content

Everything editable lives in **`src/data/farmData.ts`**:

- `BRAND` — name, address, phones, email, hours, ratings, Google links, social handles
- `FISH_COLLECTION` — fish varieties (name, description, care note, category, image)
- `FISH_CATEGORIES` — filter chips
- `DELIVERY_STEPS` — 3-step ordering flow
- `YOUTUBE_GUIDES` — video guides (thumbnail auto-loads from `videoId`)
- `COMMUNITY_HIGHLIGHTS` — YouTube / Facebook community posts
- `buildWhatsAppUrl()` / `WHATSAPP_NUMBER` — WhatsApp contact

### Replacing the fish photos

Images are currently **representative stock visuals** from Pexels. To use authentic farm photos:

1. Drop them in `public/images/supplied/`
2. Update the matching `imageSrc` in `FISH_COLLECTION` to `/images/supplied/your-photo.jpg`
3. Also update `HERO_IMG`, `HERO_IMG_2` and `STORY_IMG` at the top of `src/App.tsx`

## Deploying

The build outputs a single self-contained `dist/index.html`.

**Vercel** (recommended)

```bash
npm i -g vercel
vercel --prod
```

**Netlify**

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

**GitHub Pages**

```bash
npm run build
npx gh-pages -d dist
```

**Cloudflare Pages** — connect the repo, build command `npm run build`, output dir `dist`.
