# PortKit Theme Editor (QubeGrid Assessment)

An interactive eCommerce storefront theme customizer built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS**. Edits in the left customization panel update the live storefront preview on the right immediately, with automatic `localStorage` persistence and Desktop/Mobile container-query previews.

## Features

- **Five Customization Tabs**
  - **General**: Store name, Primary & Secondary colors (color pickers + hex inputs with automatic WCAG contrast text calculation), and typography selection (`Space Grotesk + Figtree` default, `Inter`, `DM Mono`).
  - **Header**: Logo URL with broken-image fallback, announcement bar toggle, and navigation menu items (add, edit, reorder, remove with stable IDs).
  - **Hero**: Show/hide toggle, heading, subheading, background image URL, CTA button text, and button URL.
  - **Featured Products**: Show/hide toggle, section heading, product count (`1–6`), and multi-select product checklist from mock catalog data.
  - **Footer**: Store description, social media links (add, edit, reorder, remove), and copyright text.
- **Live Storefront Preview**
  - Instant updates without page reload.
  - **Desktop / Mobile (`375px`)** toggle powered by CSS `@container` queries rather than viewport breakpoints.
  - Scoped CSS custom properties (`--theme-primary`, `--theme-secondary`, `--theme-primary-contrast`, `--theme-secondary-contrast`, `--theme-heading-font`, `--theme-body-font`) applied only to the preview container so editor controls remain isolated.
  - Safe URL sanitization (`http://`, `https://`, `mailto:`, `/path`, `#anchor`) and non-navigating preview links (`preventDefault` with target tooltip).
- **Persistence & Reset**
  - Hydration-safe `localStorage` persistence under versioned key `qubegrid-theme-v1` with schema validation and fallback on corrupt or blocked storage.
  - In-page two-step confirmation for **Reset** (restores default PortKit theme without page reload).

## Setup

**Prerequisites:** Node.js `v24.18.0` (or Node 20+) and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm run start
```

> Note: On a fresh clone, run `npm run build` (or `npm run dev`) once before `npx tsc --noEmit` so Next.js generates `.next/` global types such as `LayoutProps`.

## Architecture and State Management

- **Entry & Shell**: `app/page.tsx` mounts `ThemeEditor` (`components/editor/ThemeEditor.tsx`), which hosts the dark top bar (`Desktop` / `Mobile` toggle) and two-pane layout (`CustomizationPanel` + `StorefrontPreview`).
- **Typed State (`types/theme.ts`, `hooks/useThemeEditor.ts`)**:
  - `ThemeConfig` holds five typed sections: `general`, `header`, `hero`, `products`, and `footer`.
  - `useThemeEditor` manages `theme`, `activeTab`, and `previewMode`, exposing an immutable typed `updateField(section, key, value)` updater and `resetTheme`.
- **Storage Lifecycle (`lib/theme-storage.ts`)**:
  - Server render and initial client render both start with `DEFAULT_THEME` (`lib/default-theme.ts`) to prevent hydration mismatches.
  - After mount, `loadStoredTheme()` reads `qubegrid-theme-v1`, validates every field against defaults via `validateTheme()`, repairs/deduplicates item IDs, and falls back safely on malformed JSON or blocked storage.
  - Subsequent edits debounce-save (`400ms`) to `localStorage` and flush on unmount.
- **UI & Preview Modules**:
  - `components/ui/`: Reusable accessible controls (`TextField`, `TextAreaField`, `ColorField`, `SelectField`, `ToggleSwitch`, `NumberField`, `LinkListEditor`, `UrlField`, `SafeImage`).
  - `components/editor/tabs/`: `GeneralTab`, `HeaderTab`, `HeroTab`, `ProductsTab`, `FooterTab`.
  - `components/preview/`: `StoreHeader`, `HeroSection`, `FeaturedProducts`, `StoreFooter` inside `StorefrontPreview`.

## Testing

Verified commands on the current codebase:

- `npm run lint` — **0 errors, 1 warning** (`@next/next/no-img-element` in `components/ui/SafeImage.tsx`, intentional so arbitrary user-entered image URLs work without `next/image` remote domain restrictions).
- `npx tsc --noEmit` — **0 errors**.
- `npm run build` — **Exit 0** (Next.js 16.5.1 Turbopack; `/` and `/_not-found` built as static pages).

## Limitations and AI Assistance

- **Scope**: Client-side only (no backend/API). Preview links are intentionally inert (`preventDefault`). Optional features such as undo/redo, drag-and-drop reordering, and local file upload are not included.
- **AI Assistance**: Implemented with AI assistance (Antigravity); all generated code, visual polish, and build/lint/typecheck outputs were directly reviewed and verified.

## Image credits

Hero and product photography comes from [Pexels](https://www.pexels.com/) under the free Pexels license (free for commercial use, no attribution required).

| File | Subject | Used for |
|---|---|---|
| `public/images/p1.jpg` | Laptop on a desk stand | Default store logo (`lib/default-theme.ts`) |
| `public/images/p6.jpg` | Wall chargers in a power strip | PortKit 65W GaN Charger |
| `public/images/p5.jpg` | USB cable connector | Braided USB-C Cable |
| `public/images/p4.jpg` | Power bank with cables | Slim MagPower 10K |
| `public/images/p3.jpg` | Wireless earbuds | Pulse ANC Earbuds |
| `public/images/p7.jpg` | Multi-port power strip | Default hero image (`lib/default-theme.ts`) & 7-in-1 Aluminum Hub |
| `public/images/p8.jpg` | Laptop raised on a desk stand | Weighted Desk Stand |
| `public/images/p9.jpg` | Headphones on a wooden desk stand | `PRODUCT_IMAGE_FALLBACK` (shown if a product image fails to load) |
| `public/images/p2.jpg` | Car wheel | Reserved — no matching product, not referenced |

> **TODO:** add the photographer name and the Pexels photo URL for each file above.
> **TODO:** re-encode `p7.jpg` (876 KB), `p8.jpg` (2.1 MB) and `p9.jpg` (2.5 MB) — they are full-resolution originals and should be resized to ~1200 px wide for production.

Every image path is declared once: product images and the fallback in `lib/mock-products.ts`, the hero and logo in `lib/default-theme.ts`. Components read them from those modules instead of hardcoding paths. The original placeholder SVGs (`gan-charger.svg`, `usbc-cable.svg`, `power-bank.svg`, `earbuds.svg`, `usb-hub.svg`, `phone-stand.svg`, `portkit-hero.svg`) are kept in `public/images/` but no longer referenced; `portkit-logo.svg` is still the store logo.

## Live Demo

- Deployed URL: _Pending Vercel deployment_
