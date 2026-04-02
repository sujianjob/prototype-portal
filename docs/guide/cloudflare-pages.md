# Cloudflare Pages 部署

这个站点是纯静态构建，部署到 Cloudflare Pages 很直接。

如果你想要 README 里的“一键部署”按钮，请使用仓库根目录的 `wrangler.jsonc` 走 Cloudflare Workers 路线；如果你更习惯 Pages 控制台托管，就按本页配置即可。

## 构建设置

- Build command: `npm run docs:build`
- Build output directory: `docs/.vitepress/dist`
- Node.js version: 建议 `20`

## 推荐做法

- 仓库里只保留静态 HTML 原型和 Markdown 文档，不把大文件或二进制产物提交进来。
- 如果以后需要原型访问权限，可以在 Cloudflare 层做访问控制，不必先改站点结构。
- 如果后续页面很多，可以按项目拆成多个目录，或者后面再加内容自动生成脚本。

## 发布流程

1. 提交新的项目页、迭代页或功能页。
2. 同时提交对应的 HTML 原型。
3. Cloudflare Pages 自动构建并发布。
4. 评审时直接发功能页链接，而不是单独发 HTML 文件。
