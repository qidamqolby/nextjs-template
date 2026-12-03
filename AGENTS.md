<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project organization

- Use the existing Pages Router. Put route implementations, the Custom App,
  and the Custom Document in src/pages.
- Keep reusable UI in src/components/ui, reusable hooks in src/hooks, Zustand
  stores in src/stores, application settings in src/config, and libraries in src/lib.
- Import global CSS from src/pages/_app.tsx. Keep server-only Emotion CSS
  extraction in src/pages/_document.tsx.
- Use the @/ alias for src imports. Group business-specific code by feature
  in src/features when needed; do not create empty feature folders in advance.
- Files in src/pages with page extensions become routes. Keep supporting UI,
  hooks, types, and other non-route modules outside that directory.
