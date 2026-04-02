# Prototype Portal

一个基于 `VitePress + Driver.js` 的静态原型门户模板，用来把项目说明、迭代记录、功能文档和 HTML 原型放在同一个站点中管理。仓库内的 `nebula` 内容是演示数据，可直接替换成你自己的项目。

## 功能特点

- 用 `docs/projects/<project-key>/` 管项目、迭代和功能页。
- 用 `docs/prototype-sources/` 管嵌入式原型 HTML。
- 用 `PrototypeCanvas.vue` 和 Driver.js 给页面变更做标注。
- 纯静态产物，可部署到 Vercel、Cloudflare Workers 或 Cloudflare Pages。

## 本地启动

```bash
npm install
npm run docs:dev
```

默认地址是 `http://127.0.0.1:4174`。

## 构建

```bash
npm run docs:build
npm run docs:preview
```

构建产物输出到 `docs/.vitepress/dist`。建议使用 Node.js 20。

## 一键部署

下面的按钮已经指向当前 GitHub 仓库；如果你后续更换了仓库所有者或仓库名，再同步更新这里的链接即可。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sujianjob/prototype-portal)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/sujianjob/prototype-portal)

- `vercel.json` 已声明 `buildCommand`、`installCommand` 和 `outputDirectory`。
- `wrangler.jsonc` 已声明静态资源目录，适合通过 Cloudflare Workers 的 Deploy Button 一键部署。
- 如果你更偏好 Cloudflare Pages，也可以直接使用 `npm run docs:build` 和 `docs/.vitepress/dist` 做静态托管。

## 项目结构

```text
docs/
  .vitepress/
  guide/
  projects/
  prototype-sources/
  public/prototypes/
```

- `docs/.vitepress/`：站点配置、自定义主题和组件。
- `docs/projects/`：项目、迭代、功能说明文档。
- `docs/prototype-sources/`：嵌入预览使用的原型源文件。
- `docs/public/prototypes/`：可直接公开访问的原型 HTML 副本。

## 开源协作

- 提交前至少跑一次 `npm run docs:build`。
- 贡献说明见 `CONTRIBUTING.md`。
- 安全问题处理见 `SECURITY.md`。
- 许可证见 `LICENSE`。
