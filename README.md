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

## Live Demo

- Deployed URL: _Pending Vercel deployment_
