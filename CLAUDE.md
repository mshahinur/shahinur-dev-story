# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Package Manager

Use **yarn**, not npm.

## Commands

```bash
# Development (Webpack dev server on :8080)
yarn dev

# Production build
yarn build

# Analyze bundle size
yarn analyze

# Testing
yarn test
yarn test --watch

# Linting & formatting
yarn lint          # JavaScript
yarn lint:fix
yarn lint:css      # CSS
yarn lint:css:fix
yarn format        # Prettier (JS, JSX, JSON, CSS, MD)
yarn format:check
```

Before committing, run `yarn lint`, `yarn lint:css`, then `yarn format`.

## Architecture Overview

This is a **scroll-driven SVG animation portfolio** — a single-page app with no routing. Scrolling drives all visual transitions through a custom animation engine.

### How it works

1. **`src/index.js`** — React 18 `createRoot`, error boundary, web vitals
2. **`src/App.js`** — tracks viewport dimensions, detects fast-scroll, renders empty `<div>` placeholders at scroll positions that serve as IntersectionObserver triggers
3. **`src/scene/index.js`** — renders the main SVG, attaches IntersectionObserver to the App's scroll placeholders, fires `tickFunction` on scroll events
4. **`src/scene/tickFunction.js`** — reads `window.pageYOffset`, calls `calculateStyles`, and imperatively sets inline styles on SVG elements
5. **`src/scene/calculateStyles.js`** — maps scroll position → CSS property values using keyframe definitions from `transitions.js`
6. **`src/scene/transitions.js`** — contains `SCENE_TIMING` and all keyframe animation objects; **this is the primary file to edit when changing animation behavior**
7. **`src/scene/scenes/`** — modular scene files (desk, freelance, company, founder, frame, lightsOff, space, contacts); each exports animation definitions for that narrative phase

### Key patterns

- **Animation keyframes**: Objects mapping scroll ranges to CSS property values; D3 (`d3-interpolate`) handles interpolation between values
- **SVG gradient preservation**: Animations skip `stop-color` properties intentionally — see the Known Issues section in README
- **Fast-scroll detection**: App.js fires a custom `fastscroll` window event when delta exceeds 100px/frame; scene animations can respond differently
- **iOS Chrome quirks**: App.js has explicit scroll restoration and document height fixes for iOS Chrome

### Sub-project

`developer-playbook-ai-era/` is an independent Vite + React + Tailwind landing page deployed alongside the main app via Vercel. It has its own `package.json` and dev server (`:5173`). Changes there don't affect the main portfolio.

## Animation Debugger

In development, press **Ctrl/Cmd + D** to toggle the real-time animation overlay.

Console API (available as `window.animationDebugger` in dev):
```javascript
animationDebugger.jumpToScene("company"); // scene names: desk, freelance, company, founder, frame, lightsOff, space, contacts
animationDebugger.listScenes();
animationDebugger.exportState();
animationDebugger.logState();
```

## Build Config Notes

- **Webpack**: `webpack.config.babel.js` — custom `SVGIdPlugin` strips auto-generated IDs from design-tool SVGs; SVGO is disabled in dev for speed
- **Code splitting**: vendors, scenes, and defaults are separate chunks
- **CSS**: PostCSS with `postcss-nested`, `postcss-import`, `postcss-preset-env`, cssnano — no Tailwind in the main project
- **Jest**: jsdom environment; mocks for CSS/SVG/image assets live in `src/__mocks__/`

## Node Requirement

Node.js `>=22.x` required.
