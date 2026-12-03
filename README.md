# Chirag ❤️ Anshu — Chakravarti Vivah 2027

An interactive, bilingual (Hindi + English), mobile-first digital wedding invitation inspired by Digambar Jain traditions and the temple architecture of **Shri Kundalpur Bade Baba Siddha Kshetra**.

## Highlights

- **Interactive 3D Velvet Invitation Book** with hinged cover opening, gilded edges, Jain Om lotus medallion, and reduced-motion fallback.
- **Custom Hand-Painted Couple Illustrations** (`public/images/couple/`) in coordinated apricot-peach Hathkargha Khadi wedding attire.
- **Pull-to-Reveal Golden Scroll (Save the Date)** supporting mobile touch drag, desktop pointer drag, and accessible tap/keyboard reveal, paired with a timezone-accurate (`Asia/Kolkata`) live countdown and RFC 5545 `.ics` / Google Calendar export.
- **Personalized Family Experience** via first-visit selector, `localStorage`, and direct URL parameters (`?side=groom`, `?side=bride`, `?side=both`) with built-in scannable SVG QR code generation and downloads.
- **Chakravarti Vivah Storytelling & Sacred Rituals** including interactive Seven Interconnected Golden Circles for the Seven Pheras.
- **Swipeable 3D Event Carousel & Expandable Day-by-Day Timeline** with centralized visibility filtering (`COMMON` / `GROOM` / `BRIDE`) and strictly zero dress-code labels or fields.
- **Venues, Kundalpur Pilgrimage & Groom-Side Travel Route** (`Neemuch → Kota → Damoh → Hatta → Kundalpur → Damoh → Kota → Neemuch`, visible exclusively in the Groom-side experience or when explored under Both Families).
- **Wedding Gallery with Native `<dialog>` Lightbox** and **Floating Devotional Instrumental Music Player** (locally hosted royalty-free Raag Bhupali instrumental, opt-in only with gentle fade-in).
- **WhatsApp / Social Open Graph Preview Card** (`/opengraph-image`), custom Jain-motif favicon (`/icon.svg`), and web app manifest (`/manifest.webmanifest`).

## Centralized Editable Configuration

All wedding content can be updated without modifying UI components:

| File | What You Can Edit |
| --- | --- |
| `src/config/wedding.ts` | Couple names, sacred greetings, invitation message, dates, locations, couple asset paths, SEO metadata |
| `src/config/events.ts` | Individual wedding ceremony names, exact timings, venues, visibility (`COMMON` / `GROOM` / `BRIDE`), Google Maps links |
| `src/config/venues.ts` | Verified street addresses for Hatta, Kundalpur, and Neemuch venues + groom-side travel stops |
| `src/config/rituals.ts` | Ritual explanations and family-approved wording for each of the Seven Pheras |
| `src/config/chakravarti.ts` | Bilingual Chakravarti Vivah cultural & spiritual pillars |
| `src/config/gallery.ts` | Gallery items & real family photographs (place images in `public/images/gallery/`) |
| `src/config/music.ts` | Local audio file path (`public/audio/jain-instrumental.m4a` or custom `.mp3`), target volume, fade-in duration |
| `src/config/translations.ts` | Centralized Hindi + English UI labels |
| `src/config/theme.ts` | Color palette and typography variables |

## Direct Family URLs (for WhatsApp Sharing)

- **Groom's Side — All Events (23, 24, 25, 26 & 31 Jan):** `https://anshuwedschirag.in/?side=groom` (short alias: `/?v=g1`)
- **Groom's Side — Main Wedding & Reception Only (25, 26 & 31 Jan):** `https://anshuwedschirag.in/?side=groom&t=2` (short alias: `/?v=g2`)
- **Bride's Side (25 & 26 Jan, Hatta):** `https://anshuwedschirag.in/?side=bride` (short alias: `/?v=b`)
- **Hindi-First Links (add `&lang=hi` to any link):** e.g. `https://anshuwedschirag.in/?side=groom&lang=hi` or `https://anshuwedschirag.in/?side=bride&lang=hi`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Free Deployment on Vercel (Custom Domain Ready)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new) (Hobby/Free tier — Next.js App Router is detected automatically).
3. Optional: set environment variable `NEXT_PUBLIC_SITE_URL=https://anshuwedschirag.in` so WhatsApp Open Graph metadata always resolves to your custom domain.
4. Connect your custom domain (`anshuwedschirag.in`) under **Project Settings → Domains** in Vercel.

Or deploy directly from the terminal:

```bash
npx vercel
```
