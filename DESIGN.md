# DESIGN.md — Nate Smith Auto Detailing

**Purpose:** This is a build spec for Claude Code. Produce a marketing website for **Nate Smith Auto Detailing**, an auto detailing, ceramic coating, and window tinting shop in Whitinsville, MA. Use the **exact same design system, layout, and component set we've used across this thread** (Stallone / Coat Pro / Achieve) — bold condensed display type, pill buttons, before/after sliders, badge marquee, value cards, 4-step process, the full section flow — but apply **Nate Smith's own color scheme, content, and services**. Do **not** copy any other company's logo, text, or images verbatim.

**The swap, in one line:** keep the established *structure + typography + components*, change *colors → Nate Smith black/orange-red/white*, change *subject → auto detailing instead of pressure washing*, change *all copy → Nate Smith's real info*.

**Theme:** clean, sleek, premium automotive — "transform your vehicle / showroom shine / protected and looking brand new." Same punchy visual system as the prior sites; automotive flavor.

**Stack:** Build with **Next.js (App Router) + TypeScript + Tailwind CSS** (same project structure as §1).

---

## 0. Company facts (use these everywhere)

- **Business name:** Nate Smith Auto Detailing.
- **What they do:** premium auto detailing (interior + exterior), top-quality **ceramic coatings**, and expert **window tinting** for **cars, trucks, and boats**.
- **Positioning copy (from their site):** "We specialize in transforming your vehicle with premium detailing services, top-quality ceramic coatings, and expert window tinting. Our detailing process goes beyond the surface, restoring and protecting your car's interior and exterior to keep it looking brand new. With our ceramic coatings, we offer long-lasting protection, enhancing shine and making cleaning easier. Our professional window tinting provides privacy, UV protection, and a sleek, stylish look. Quality and customer satisfaction come first."
- **Location:** Whitinsville, MA, USA. (They've recently opened a **new shop** — feel free to mention "our new shop.")
- **Phone:** (978) 302-5083 — use as a `tel:+19783025083` click-to-call everywhere.
- **Email:** available on their contact page (obfuscated on the live site) — *use a clearly-marked placeholder / contact-form link rather than guessing the address.*
- **Booking:** online via their Square store — **https://nate-smith-auto-detailing.square.site/**. Primary CTA everywhere is **"Book Now"**, linking here. Secondary: "Check Out Our Store."
- **Socials:** Facebook `facebook.com/natesmithautodetailing`, Instagram `instagram.com/natesmith_autodetailing`, YouTube `youtube.com/@natesmithautodetailing13`.
- **Existing pages / nav:** Home · Pricing · Gallery · About Us · Book Now.

---

## 1. Tech stack & ground rules

**Stack: Next.js (App Router) + TypeScript + Tailwind CSS.** Scaffold with `npx create-next-app@latest --typescript --tailwind --app --eslint`.

- **Project structure:**
  - `app/page.tsx` — homepage, composed of section components.
  - `app/layout.tsx` — root layout: fonts, metadata, global header/footer.
  - `app/globals.css` — Tailwind directives + a few CSS variables/utilities.
  - `components/` — one file per section + reusable UI (`Button.tsx`, `ServiceCard.tsx`, `BeforeAfterSlider.tsx`, `BadgeMarquee.tsx`, `Header.tsx`, `Footer.tsx`, etc.). Each is a typed React component with a `Props` interface.
  - `lib/content.ts` — site copy/data (services, gallery, reviews, steps, values) as typed constants so content is easy to edit in one place.
  - `public/` — images and SVGs.
- **TypeScript everywhere.** No `any`. Define `interface` types for every component's props and for the content data shapes in `lib/content.ts`.
- **Styling is Tailwind utility classes**, driven by a custom theme in `tailwind.config.ts` (see §2). Avoid hand-written CSS except for keyframes (marquee), the before/after clip logic, and anything truly dynamic. Group repeated utility patterns with `@apply` or small components.
- **Server vs client components:** sections are Server Components by default. Add `"use client"` only where interactivity is needed — `Header` (mobile menu + scroll state), `BeforeAfterSlider` (drag), the scroll-reveal wrapper, and any gallery lightbox/carousel.
- **Fonts via `next/font/google`** (Bebas Neue + Poppins) — see §3.
- **Images via `next/image`** for lazy-loading, responsive `sizes`, `webp`. Always set `alt`.
- **Mobile-first, fully responsive.** Tailwind breakpoints `md:` (768px), `lg:` (1024px). Hero, grids, gallery, and sliders reflow cleanly on phones.
- **Smooth-scroll** for in-page anchors (`scroll-smooth` on `<html>`). Sticky header.
- **Accessibility:** semantic landmarks, alt text, visible `focus-visible:` rings, AA contrast. Buttons and sliders keyboard-operable.
- **Performance:** `next/image` for all imagery, lazy-load below the fold, minimal client JS.
- Deliver clean, typed, commented code.

---

## 2. Brand color system (Nate Smith)

Nate Smith's palette is **black + bright orange-red on white**, with gray for secondary text/borders. These are the exact values pulled from their site. Define them in `tailwind.config.ts` under `theme.extend`.

| Role (was, in Stallone) | Nate Smith color | Hex |
|---|---|---|
| Primary dark / dark sections / body text (was teal-700) | **Black / near-black** | `#000000` / `#0b0b0b` |
| Accent "punch" — eyebrows, highlights, slider handle, key words (was red) | **Orange-red** | `#ff4500` |
| Dark gray (cards on black, secondary surfaces) | **Charcoal** | `#353535` |
| Light alt-section background (was sage) | **Light gray** | `#f1f1f1` |
| Page / card background | **White** | `#ffffff` |
| Muted copy / borders | **Gray** | `#cccccc` |

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#000000", // PRIMARY dark — dark sections, headlines, body text
          850: "#0b0b0b", // near-black for deepest fields
          700: "#353535", // charcoal — secondary dark surfaces / cards on black
        },
        brand: {
          orange:  "#ff4500", // PRIMARY accent — eyebrows, key words, slider handle, hovers, "Book Now"
          orange2: "#cc3700", // darker orange — button hover / pressed
        },
        mist: "#f1f1f1",  // light alternating-section background
        line: "#cccccc",  // borders / muted captions
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"], // Bebas Neue
        body: ["var(--font-poppins)", "sans-serif"],  // Poppins
      },
      borderRadius: { pill: "100px", card: "16px" },
      maxWidth: { site: "1200px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 30s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
```

**Usage rules (mirror the established logic, recolored):**
- Default page background is **white**; long-form body text is **near-black `#0b0b0b`**. Use **light gray `#f1f1f1`** for alternating sections so white blocks don't run together (replaces Stallone's sage). Use `#cccccc` for hairline borders and muted captions only.
- "Hero" and emphasis bands use a **black background** (`ink-900`/`ink-850`) with white text — sleek and automotive (replaces Stallone's dark-teal bands). Charcoal `#353535` works for cards sitting on black.
- **Orange-red is the accent only** — eyebrow labels, the before/after slider handle, icon fills, small underlines, hovers, the "Book Now" buttons, and the one highlighted word in big headlines. Never large fields of orange.
- Black + white + orange-red is the signature combo; gray strictly secondary.
- Body default in `globals.css`: `body { @apply text-ink-850 bg-white font-body; }`.

---

## 3. Typography (same as the prior sites)

Identical type system — core to "the same design." Load with `next/font/google`. (Note: Nate Smith's live site uses Oswald, a condensed bold sans; **Bebas Neue keeps the same condensed-athletic feel** and is what we've used throughout this thread, so stick with it.)

| Role | Font | Notes |
|---|---|---|
| **Display / headings** | **Bebas Neue** | Tall, condensed, bold. H1–H3, buttons, big stats, eyebrows. |
| **Body / UI** | **Poppins** | Paragraphs, nav, labels, captions. Weights 300–700. |

```ts
// app/layout.tsx
import { Bebas_Neue, Poppins } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const poppins = Poppins({ weight: ["300","400","500","600","700"], subsets: ["latin"], variable: "--font-poppins", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${poppins.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
```

**Type scale (desktop):**

| Element | Font | Size | Line-height | Color |
|---|---|---|---|---|
| H1 (hero) | Bebas Neue | `clamp(48px, 7vw, 72px)` | 1.1 | white on black |
| H2 (section super-headline) | Bebas Neue | `clamp(44px, 9vw, 97px)` | 1.0 | white or ink-900 |
| H3 (card titles) | Bebas Neue | `clamp(24px, 3vw, 34px)` | 1.1 | ink-900 |
| Eyebrow / kicker | Poppins | 14px / 600 | 1 | UPPERCASE, letter-spacing .12em, **brand-orange** |
| Body | Poppins | 16–18px / 400 | 1.65 | ink-850 / line |
| Button label | Bebas Neue | 18px / 700 | 1 | white |
| Fine print / footer | Poppins | 13px | 1.5 | line |

Tailwind examples — hero H1: `font-display text-white text-[clamp(48px,7vw,72px)] leading-[1.1] tracking-[0.01em]`; eyebrow: `font-body font-semibold text-[14px] uppercase tracking-[0.12em] text-brand-orange`.

**Signature heading treatment:** color ONE key word **orange-red** while the rest stays white/black — e.g. "We Make Your Ride Look **Brand New**." Wrap the punch word in `<span className="text-brand-orange">`.

---

## 4. Core components (same as the prior sites, recolored)

### 4.1 Buttons — `components/Button.tsx`
Primary CTA is a **pill**. Typed component with `variant` + `href` props:
```tsx
type ButtonProps = { href: string; variant?: "primary" | "accent" | "ghost"; children: React.ReactNode };

const base =
  "inline-flex items-center gap-2 font-display font-bold text-[18px] tracking-[0.02em] " +
  "px-5 py-3 rounded-pill transition-transform transition-colors duration-150 " +
  "hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange";

const variants = {
  primary: "bg-ink-900 text-white hover:bg-ink-850",
  accent:  "bg-brand-orange text-white hover:bg-brand-orange2",
  ghost:   "bg-transparent text-ink-900 ring-2 ring-inset ring-ink-900",
};

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  return <a href={href} className={`${base} ${variants[variant]}`}>{children}</a>;
}
```
The top CTA everywhere reads **"Book Now"** and links to the Square store (`https://nate-smith-auto-detailing.square.site/`). Use the **orange** `accent` variant for it so it pops, especially on black. Secondary CTAs: "View Pricing," "See the Gallery."

### 4.2 Service cards — `components/ServiceCard.tsx`
Image-topped cards, rounded corners. Hover (desktop) lifts the card and reveals a short description; on mobile the blurb shows by default. Typed props, `next/image`:
```tsx
type ServiceCardProps = { title: string; blurb: string; href: string; img: string; alt: string };
```
Wrapper: `group rounded-card overflow-hidden bg-white shadow-[0_6px_24px_rgba(0,0,0,0.10)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.20)]`. Image: `w-full aspect-[3/2] object-cover`. Reveal blurb on `md:` with `max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all`; visible by default below `md`.

### 4.3 Before / After slider ★ (signature element) — `components/BeforeAfterSlider.tsx`
**A perfect fit for auto detailing** — dirty/dull → spotless/glossy. Mark `"use client"`. Two stacked images, a vertical divider with a round grab-handle in **brand-orange**, drag to wipe between "before" (dirty interior/oxidized paint) and "after" (detailed, ceramic-coated shine).

Implementation: `useState<number>` for divider percentage; two `next/image` layers absolutely positioned; clip the top image with inline `style={{ clipPath: \`inset(0 ${100 - pos}% 0 0)\` }}`; a handle `<button>` updates `pos` on pointer move (`onPointerDown/Move/Up`) and on `ArrowLeft`/`ArrowRight` keydown. Default `pos = 50`. Label the two sides "BEFORE" / "AFTER" in small `font-display` tags. All drag math typed (`number`), no `any`. Use 2–3 of these (paint correction, interior, headlight/boat).

### 4.4 Scrolling badge marquee — `components/BadgeMarquee.tsx`
Horizontal auto-scrolling strip, duplicated content for a seamless loop (`animate-marquee`), pause on hover (`hover:[animation-play-state:paused]`). On a **black** or light-gray band. Nate Smith badge phrases: **Cars · Trucks · Boats · Ceramic Coatings · Window Tinting · Interior & Exterior · UV Protection · Whitinsville, MA · Quality First.** Separate items with a small orange diamond/star glyph.

### 4.5 Stat / icon blocks
Round icon (or single big letter) above a short bold title and one-line description. Used for the values section and the process steps. Icon fills in orange on black, or black on white.

---

## 5. Page structure (sections, in order)

Build the homepage (`app/page.tsx`) by composing one component per section. Each section is full-width with inner container `max-w-site mx-auto px-6` and padding `py-[clamp(64px,10vw,120px)]`. Pull all copy/data from `lib/content.ts`.

### 5.1 Sticky header / nav — `Header.tsx` (`"use client"`)
- Left: Nate Smith logo (wordmark in Bebas Neue + a small automotive mark if you generate one).
- Center/right: nav — **Home**, **Services** (anchor to services section), **Pricing**, **Gallery**, **About Us**.
- Far right: phone `(978) 302-5083` as a `tel:` link + an orange pill **"Book Now"** button (→ Square store).
- Mobile: hamburger → full-screen overlay menu, **black** background, white Bebas Neue links, "Book Now" CTA pinned at bottom.
- Header transparent over the hero, then solid **white** background + subtle shadow on scroll.

### 5.2 Hero
- **Black full-bleed background** (`ink-850`) — ideally a darkened photo of a glossy detailed car (or a rotating slideshow of their work, like their current site), with a black overlay so white text pops.
- Logo, then **H1** with the Nate Smith energy — e.g. "Showroom Shine, **Every Time**." or "We Make Your Ride Look **Brand New**." — a one-line subhead ("Premium auto detailing, ceramic coatings & window tinting in Whitinsville, MA"), and the primary pill CTA ("Book Now") + a secondary ghost CTA ("View Pricing").
- One orange accent word in the headline. Optionally reproduce their hero **slideshow** of detailing shots.

### 5.3 Services teaser (3 quick tiles)
Three icon tiles under the hero — **Auto Detailing / Ceramic Coatings / Window Tinting** — each a simple line icon + name. Fast jump menu.

### 5.4 Badge marquee
The scrolling trust strip from §4.4, on a light-gray or black band.

### 5.5 "Everything Your Vehicle Needs — Done Right"
- Big H2 + one-paragraph positioning statement drawn from their copy: "At Nate Smith Auto Detailing we transform your car, truck, or boat — restoring and protecting inside and out so it looks brand new, where quality and customer satisfaction come first."
- **Grid of service cards** (§4.2):
  - **Interior Detailing** — "Deep interior cleaning that restores and protects your cabin — seats, carpets, trim, and more."
  - **Exterior Detailing** — "Wash, decontamination, and paint care that brings back a deep, clean shine."
  - **Ceramic Coatings** — "Long-lasting protection that enhances shine and makes cleaning easier."
  - **Window Tinting** — "Professional tinting for privacy, UV protection, and a sleek, stylish look."
  - **Boat & Truck Detailing** — "Not just cars — we detail trucks and boats with the same premium care."
  - **Paint Correction** *(optional, if offered)* — "Remove swirls and oxidation to restore a glossy, showroom finish."

### 5.6 Mid-page CTA band
Full-width **black band**: a "ready to book?" line on the left, orange pill **"Book Now"** on the right. White text, high contrast.

### 5.7 Results — before/after
Header ("See the Transformation"), then one or two **before/after sliders** (§4.3): dirty → detailed, oxidized → ceramic-glossy, untinted → tinted.

### 5.8 Gallery
A bold **photo gallery** of completed work (Nate's site has a dedicated Gallery page). Masonry or responsive grid using `next/image`, optional lightbox (`"use client"`). Pull from `lib/content.ts`. Include a "See Full Gallery" CTA.

### 5.9 Reviews
- "What Customers Say" eyebrow + 3 testimonial cards (carousel on mobile).
- Each: 5-star graphic (orange stars), the quote, customer **name**, short line ("Whitinsville, MA").
- *No public testimonials on the homepage — use clearly-marked placeholders for the client to replace, or embed Google/Facebook reviews later.*

### 5.10 About / brand story (replaces Stallone's "family-owned" section)
- Eyebrow, big H2 ("About **Nate Smith**"), warm paragraph: locally based in Whitinsville, MA, specializing in detailing, ceramic coatings, and window tinting for cars, trucks, and boats, with a recently opened **new shop** — where quality and customer satisfaction come first.
- Photo slot for Nate / the shop. Optional "Whitinsville, MA" or "New Shop Now Open" badge accent (orange/black).

### 5.11 "Why Nate Smith" — value cards (replaces Stallone's C.H.A.M.P.)
Four icon/letter blocks (§4.5) grounded in their copy:
- **Quality First** — Premium products and meticulous work on every vehicle.
- **Beyond the Surface** — Detailing that restores and protects, inside and out.
- **Lasting Protection** — Ceramic coatings and tint that keep your vehicle looking new.
- **Customer Satisfaction** — Your happiness comes first, every time.

Big orange/black icons or initials (Bebas Neue) over a short title and one sentence.

### 5.12 How it works — 4 steps
Header ("How It Works"), numbered horizontal stepper (vertical on mobile), orange number badges:
1. **Book Online** — choose your service and time through our Square store.
2. **Bring It In** — drop your car, truck, or boat at our Whitinsville shop.
3. **We Detail It** — premium detailing, ceramic coating, or tint by hand.
4. **Drive Away Like New** — protected, glossy, and looking brand new.

Connect steps with a dashed line/arrow.

### 5.13 Location / contact
- Eyebrow "— Find us", H2 ("Detailing in **Whitinsville, MA**"), the address line ("Whitinsville, MA, USA"), click-to-call `(978) 302-5083`, and a "Book Now" CTA.
- Optional simple map graphic or a shop photo. *(Use a placeholder for the exact street address and hours for the client to confirm.)*

### 5.14 Final CTA
Big **black** closing band: eyebrow ("— Ready for a fresh detail?"), H2 with an orange accent word ("Book Your **Detail** Today"), one persuasive line, primary pill CTA ("Book Now") + phone `(978) 302-5083`.

### 5.15 Footer
**Black** footer (`ink-850`), white/gray text, multi-column:
- Col 1: white Nate Smith logo + one-line description ("Premium auto detailing, ceramic coatings, and window tinting in Whitinsville, MA.") + a "Book Now" link.
- Col 2: **Services** — Interior Detailing, Exterior Detailing, Ceramic Coatings, Window Tinting, Boat & Truck Detailing.
- Col 3: **Company** — Home, Pricing, Gallery, About Us, Store.
- Col 4: **Contact** — Whitinsville, MA, USA; phone `(978) 302-5083` (click-to-call); email (placeholder/contact link); social icons (Facebook, Instagram, YouTube).
- Bottom bar: © [current year] Nate Smith Auto Detailing.
- Small floating/sticky **"Book Now"** button on mobile is on-brand.

---

## 6. Motion & interaction (same as the prior sites)

- **Scroll-reveal:** reusable `components/Reveal.tsx` (`"use client"`) wraps children, uses a typed `IntersectionObserver` in `useEffect`, toggles `translate-y-4 opacity-0` → `translate-y-0 opacity-100 transition-all duration-500 ease-out`. Subtle; never bouncy.
- **Hover:** cards lift, buttons darken + rise 2px, links get an **orange** underline wipe.
- **Marquee** auto-scrolls (`animate-marquee`), pauses on hover.
- **Before/after sliders** drag with pointer + touch + keyboard.
- **Hero slideshow / gallery** can auto-advance with manual controls; pause on interaction.
- Respect `prefers-reduced-motion` via the observer gate + Tailwind `motion-reduce:` variants.
- Sleek and controlled — premium automotive, not flashy. No neon glows, no excessive parallax.

---

## 7. Imagery & iconography direction

- **Photography:** real detailing work — glossy paint reflections, clean interiors, ceramic-coated beading water, tinted windows, before/after pairs, cars/trucks/boats. Dark, moody, high-contrast automotive photography with orange accents looks great. Placeholder: detailed vehicles and shop shots.
- **Icons:** simple two-tone line icons — black with occasional orange fill. Auto icons (car, spray bottle, microfiber/buffer, water bead/shield for ceramic, window/tint, boat, truck).
- **Brand motif:** clean shine / protection — gloss highlights, a "shield" for ceramic protection, speed lines. Keep it sleek.
- **Logos/graphics:** white logo variant for black sections, black for white. SVG preferred.
- All decorative graphics use the brand palette only (black / orange-red / white / gray).

---

## 8. Copy voice

Confident, premium, customer-first. Short punchy lines (same energy as the prior sites, automotive flavor). On-brand phrasing from their site: "transforming your vehicle," "looking brand new," "long-lasting protection," "sleek, stylish look," "quality and customer satisfaction come first." Always lead CTAs with **Book Now**. Emphasize: cars/trucks/boats, ceramic coatings, window tinting, interior & exterior, Whitinsville MA, new shop.

---

## 9. Deliverable checklist

- [ ] Next.js (App Router) + TypeScript + Tailwind scaffolded; `npm run build` and `tsc --noEmit` pass with no errors and no `any`.
- [ ] **Nate Smith palette** in `tailwind.config.ts` — black-dominant dark sections, orange-red `#ff4500` accent, white pages, light-gray `#f1f1f1` alt sections, gray for borders/captions.
- [ ] Bebas Neue + Poppins via `next/font/google`; `font-display`/`font-body` utilities wired through CSS variables.
- [ ] Sections split into typed components under `components/`; copy/data in `lib/content.ts`; `"use client"` only where needed.
- [ ] All imagery uses `next/image` with alt text.
- [ ] Sticky header, transparent-over-hero → solid-on-scroll, working mobile hamburger (black overlay).
- [ ] Hero with black background (optional slideshow), big condensed headline, **orange** accent word, orange pill **"Book Now"** (→ Square store) + secondary "View Pricing."
- [ ] At least one working **before/after slider** (dirty → detailed; pointer + touch + keyboard).
- [ ] Auto-scrolling **badge marquee** (Nate Smith badges) that loops seamlessly and pauses on hover.
- [ ] Service cards for detailing / ceramic / tint / boat-truck with hover-reveal descriptions.
- [ ] **Gallery** section/grid of completed work; "Why Nate Smith" value cards; 4-step how-it-works; reviews; About Nate story; location/contact.
- [ ] Two black CTA bands (mid + final), each with **Book Now** + phone `(978) 302-5083`.
- [ ] Footer with Services / Company / Contact columns, socials (Facebook, Instagram, YouTube), address Whitinsville MA, © current year.
- [ ] Every "Book Now" links to `https://nate-smith-auto-detailing.square.site/`; phone is `tel:+19783025083`.
- [ ] Real Nate Smith facts throughout; missing email, exact address/hours, and reviews clearly marked as placeholders.
- [ ] Fully responsive at 768/1024; no horizontal scroll on phones; AA contrast; keyboard-navigable; reduced-motion fallback.

Build it section by section, test responsiveness as you go, and keep black + orange-red + white consistent from the hero to the footer.