# Kalki UI Toast — Documentation Site

Interactive documentation, live `<Toaster />` studio, copy-paste examples gallery, guides, and full API reference for [`kalki-ui-toast`](https://www.npmjs.com/package/kalki-ui-toast). Built exclusively with [`kalki-ui`](https://www.npmjs.com/package/kalki-ui) **v3.3.0** components (zero shadcn or extra UI library bloat).

**[Visit the live site →](https://kalki-ui-toast-docs.vercel.app/)**

## What's inside

- **Hero & Quick Install** — package-manager switcher (`npm` / `pnpm` / `yarn` / `bun`) with accessible copy feedback and live interactive preview cards.
- **Interactive Studio (`#playground`)** — configure every `<Toaster />` prop live (6-point position grid, theme, deck stacking, rich colors, invert, progress bar, swipe direction, RTL, duration, visible max, offset, gap, deduplication), generate copy-ready JSX in real time, and inspect `toast.getHistory()`.
- **Examples Gallery (`#examples`)** — interactive cards covering all 10 variants (plus toast bomb), actions & undo, promises & loading transitions, headless `toast.custom()` JSX, per-toast positions, rich colors & invert, lifecycle/dedupe/non-dismissible toasts, custom CSS variables, `useToast()` hook, and keyboard/RTL accessibility — each with collapsible code snippets.
- **Guides & Recipes (`#guides`)** — keyboard-navigable tabs for Quick Start & Next.js App Router, Promises & Updates, Custom Headless UI, Theming & CSS Scoping, Accessibility & Keyboard, Hook & History, and Migration.
- **Searchable API Reference (`#api`)** — sticky TOC, live filter input, and container-query responsive tables covering exports, `toast()` methods, `<Toaster />` props, `ToastOptions`, `useToast()`, and `--kut-*` CSS variables.
- **Light & Dark Mode** — system-aware theme switcher with zero FOUC synced across both the site and live `<Toaster />`.

## Local development

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3030`.

### Testing against a local `kalki-ui-toast` build

When iterating on the sibling `../kalki-ui-toast` package before publishing to npm:

```bash
# In ../kalki-ui-toast
npm run build

# In this repo (dev or preview against local dist)
LOCAL_TOAST=1 npm run dev
```

## Scripts

```bash
npm run dev      # Start Vite dev server (port 3030)
npm run build    # Type-check and build production bundle to dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
npm run format   # Format files with Prettier
```

## Deployment

Deployed automatically to Vercel using the included [vercel.json](./vercel.json) SPA rewrite configuration.

## Related

- Package repository: [RaviTejaLadi/kalki-ui-toast](https://github.com/RaviTejaLadi/kalki-ui-toast)
- npm package: [kalki-ui-toast](https://www.npmjs.com/package/kalki-ui-toast)

## License

MIT © [Ravi Teja Ladi](https://ravitejaladi.vercel.app/)
