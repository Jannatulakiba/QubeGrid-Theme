# Phase prompts (run separately after reviewing plan)
## 1 — Foundation
Read requirements and architecture. Audit current code; if new, scaffold required stack and create typed ThemeConfig, default config and mock product list. Build two-pane editor shell and one vertical slice: store name updates preview instantly. Check build/type errors; show diff and pause.
## 2 — All controls
Implement five tab components and all mandatory fields, reusable inputs, stable IDs, immutable updates. Implement each storefront section, dynamic CSS variables, safe links and image fallback. Test each field individually. Show evidence and pause.
## 3 — Preview and persistence
Implement actual Desktop/Mobile responsive preview with container-aware styles or mode classes, localStorage validation and hydration guard, section toggles and product selection/count. Test reload, malformed storage and mobile width. Pause for review.
## 4 — Polish and optional bonus
After required tests pass, refine visual hierarchy, keyboard navigation, contrast and empty states. Choose at most one or two manageable bonuses (e.g. discard confirmation and undo/redo). Verify core behavior remains intact. Do not spend time on drag-and-drop if deadline is tight.
## 5 — Verification and delivery
Run package-defined lint, type check and production build; manually verify ACCEPTANCE_TESTS.md, record actual evidence and bugs. Prepare README from template, explain state flow and tradeoffs. Give GitHub/Vercel steps; no push/deploy/submission without approval. Update PROGRESS.md with limitations.
