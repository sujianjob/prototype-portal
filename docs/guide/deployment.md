# 部署与开源

这个仓库已经补齐了开源和托管所需的基础文件，公开到 GitHub 后可以直接接 Vercel 或 Cloudflare。

## GitHub 公开前

1. 确认 README 里的部署按钮指向当前 GitHub 仓库地址。
2. 如果你改了仓库名或仓库所有者，一起更新 README 里的部署按钮链接。
3. 首次公开前先跑一次 `npm run docs:build`，确认示例页面都能正常生成。

## Vercel 一键部署

- 仓库根目录已提供 `vercel.json`。
- 关键配置已经固定为：
  - install command: `npm install`
  - build command: `npm run docs:build`
  - output directory: `docs/.vitepress/dist`
- 推到 GitHub 后，可以直接使用 README 里的 `Deploy with Vercel` 按钮。

## Cloudflare 一键部署

- 仓库根目录已提供 `wrangler.jsonc`，用于 Cloudflare Workers Static Assets。
- 这个方案适合放 README 的 `Deploy to Cloudflare` 按钮，因为 Cloudflare 会读取仓库内的 Wrangler 配置并自动构建部署。
- 当前静态资源目录已经固定为 `docs/.vitepress/dist`。

## Cloudflare Pages 手动部署

如果你不需要按钮式部署，也可以继续用 Cloudflare Pages：

- Framework preset: `None`
- Build command: `npm run docs:build`
- Build output directory: `docs/.vitepress/dist`
- Node.js version: `20`

## 发布后建议

- 在 GitHub 仓库设置里开启 Actions 和 private vulnerability reporting。
- 如果你后续不准备发布到 npm，保留 `package.json` 里的 `"private": true` 即可。
- 如果要换成你自己的品牌名，同时更新 `README.md`、`docs/.vitepress/config.mts` 和 `docs/index.md`。
