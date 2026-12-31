# Working in this project

Next.js App Router project in TypeScript, styled with CSS Modules. See `README.md` for the layout.

- This Next.js version may differ from what you know. Check `node_modules/next/dist/docs/` first.
- Text, links and image paths belong in `content/`, not in components.
- Each component has its styles beside it in a `.module.css` file. Use the variables in
  `app/globals.css` for colours, type sizes and gutters.
- Breakpoints are 699px, 1024px and 1439px, as `max-width` queries.
- Components are server components unless they need state, effects or motion.
- Respect `prefers-reduced-motion` in new animation.
- Check changes with `npm run typecheck` and `npm run build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
