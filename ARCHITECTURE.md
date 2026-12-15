# Recommended architecture (not additional employer requirements)
```
app/page.tsx                 # mounts editor
components/editor/ThemeEditor.tsx  # client boundary and shared state
components/editor/CustomizationPanel.tsx
components/editor/tabs/{General,Header,Hero,Products,Footer}Tab.tsx
components/preview/StorefrontPreview.tsx
components/preview/{StoreHeader,HeroSection,FeaturedProducts,StoreFooter}.tsx
components/ui/               # reusable labelled inputs, switches, URL fields
hooks/useThemeEditor.ts       # typed updates, persistence, optional history
types/theme.ts
lib/{default-theme,mock-products,theme-storage}.ts
public/images/                # licensed or original mock images
```
Define ThemeConfig with general {storeName,primaryColor,secondaryColor,font}, header {logoUrl,navItems:[{id,label,url}],showAnnouncement}, hero {heading,subheading,imageUrl,buttonText,buttonUrl,enabled}, products {heading,count,selectedIds,enabled}, footer {description,socialLinks:[{id,label,url}],copyright}. Product {id,title,price,imageUrl}. Use typed updater for section/key or reducer actions, not `any`. Use immutable updates and stable IDs. Controls controlled by state; preview receives same config via props; active tab and preview mode separate UI state. Set scoped CSS custom properties --theme-primary, --theme-secondary on preview root (React CSSProperties extension); consume both in buttons, accents and surfaces with contrast.
Mobile preview: actual constrained width ~375px, desktop flexible; use container queries or explicit preview-mode classes rather than browser viewport breakpoints alone. Keep whole editor usable on narrow screens. Font map with safe fallback, validate hex values and counts. Select products by IDs then cap to count; handle empty selection. Nav/social add/edit/remove, stable IDs; validate http(s) or safe internal paths; avoid javascript: and unsafe HTML. Preview links should not navigate away accidentally (show href or controlled preview click). Use image fallback for invalid URL; plain img or appropriately configured next/image; avoid arbitrary remote optimization. No secrets.
Persistence: use a versioned localStorage key (e.g. qubegrid-theme-v1). Load after mount, validate/merge known defaults, handle corrupted JSON/storage failures; do not write defaults before hydration completes. Persist theme only; reset safely, no page reload. Optional image upload: object URL preview with revoke on replacement/unmount; document non-persistence or use bounded data URL if supported. Undo/redo (optional) stores immutable snapshots, clears redo on new edit, groups typing if useful; no storage-induced history loops.
