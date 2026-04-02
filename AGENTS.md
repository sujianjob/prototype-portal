# Repository Guidelines

## Project Structure & Module Organization
This repository is a static prototype portal built with VitePress and a small custom theme layer. Keep content under `docs/`.

- `docs/index.md`, `docs/projects/`, `docs/guide/`: primary Markdown pages.
- `docs/.vitepress/config.mts`: site navigation, sidebar, search, and footer config.
- `docs/.vitepress/theme/`: custom theme code, including Vue components such as `components/PrototypeCanvas.vue` and shared styles in `custom.css`.
- `docs/prototype-sources/<project-key>/<iteration-key>/<feature>.html`: source HTML used for embedded previews.
- `docs/public/prototypes/...`: optional public copies of prototype HTML for direct access.
- `docs/public/`: static assets such as `logo.svg`.

## Build, Test, and Development Commands
- `npm install`: install local dependencies.
- `npm run docs:dev`: start the local VitePress server for authoring and review.
- `npm run docs:build`: generate the production site into `docs/.vitepress/dist`.
- `npm run docs:preview`: preview the built site locally.
- `npm run build`: alias for `npm run docs:build`.

Use Node.js 20 to match the documented Cloudflare Pages deployment target.

## Coding Style & Naming Conventions
Follow the existing style in `docs/.vitepress/`: 2-space indentation, no semicolons, ES module syntax, and concise TypeScript types. Use:

- `PascalCase` for Vue component filenames, for example `PrototypeCanvas.vue`.
- `kebab-case` for Markdown and HTML content files, for example `review-workbench.md` and `campaign-overview.html`.
- Stable `.js-*` CSS selectors inside prototype HTML when annotations need durable targets.

Keep Markdown focused on business context first, then changes, then the prototype embed.

## Testing Guidelines
There is no automated test suite yet. Treat `npm run docs:build` as the required smoke test before opening a PR. Also verify the changed page in `npm run docs:dev`, including:

- sidebar/nav links,
- embedded prototype loading,
- annotation selectors still matching the HTML.

## Commit & Pull Request Guidelines
The repository has no established Git history yet, so start with short imperative commits, preferably Conventional Commit style such as `docs: add sprint-06 review workbench page`.

PRs should include a clear summary, affected paths (for example `docs/projects/nebula/...`), screenshots for visible theme or layout changes, and notes about any new prototype files or sidebar updates.
