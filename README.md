# Hossain Mahmud Arafat Ullah — Personal Website

**"The Strategic Narrative System"** — an editorial-grade personal website built with Next.js 15.

---

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS** (utility layer)
- **Framer Motion** (scroll reveals, hero animations)
- **Google Fonts** (Cormorant Garamond + Inter)

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Adding Your Profile Photo

Place your photo at:

```
/public/images/profile.jpg
```

**Recommended specs:**
- Portrait orientation (roughly 3:4 ratio, e.g. 800×1050 px)
- Subject framed from chest up
- File: `.jpg` or `.png` (rename to `profile.jpg`)

The hero image slot is 320×420px and uses `object-fit: cover` centered at the top. If no image is found, a placeholder is shown automatically with setup instructions.

---

## Customisation

All content is in the component files under `app/components/`:

| File | Section |
|------|---------|
| `Hero.tsx` | Name, title, description, metrics |
| `About.tsx` | Bio paragraphs, skills list |
| `IdeaEngine.tsx` | 6-stage methodology (auto-cycles, clickable) |
| `Experience.tsx` | All jobs — accordion expand/collapse |
| `Writing.tsx` | Publications and writing samples |
| `Framework.tsx` | Listen → Research → … → Influence |
| `Awards.tsx` | Professional engagements and awards |
| `Contact.tsx` | Email, phone, LinkedIn, availability |

**Color system** (in `globals.css`):
```css
--gold:  #B68B4C   /* primary accent */
--ink:   #0F172A   /* deep charcoal */
--slate: #334155   /* secondary text */
--paper: #FAFAF8   /* warm background */
```

---

## Build & Deploy

```bash
npm run build   # outputs static site to /out
```

The `next.config.ts` is set to `output: "export"` — the `/out` folder is a fully static site ready for Vercel, Netlify, GitHub Pages, or any static host.

For Vercel deployment, remove `output: "export"` from `next.config.ts` (Vercel handles Next.js natively).

---

## SEO

Edit metadata in `app/layout.tsx`:
- `title`
- `description`
- `keywords`
- `openGraph`
