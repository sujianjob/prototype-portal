# Contributing

感谢你为这个仓库贡献内容或代码。

## 本地准备

```bash
npm install
npm run docs:dev
```

提交前请至少执行一次：

```bash
npm run docs:build
```

## 内容约定

- 项目文档放在 `docs/projects/<project-key>/`。
- 原型 HTML 源文件放在 `docs/prototype-sources/<project-key>/<iteration-key>/`。
- 如果需要公开访问原型副本，再同步到 `docs/public/prototypes/`。
- 需要标注的原型元素，请补稳定的 `.js-*` 选择器。

## 提交流程

1. 新建分支。
2. 保持提交信息简短明确，例如 `docs: add campaign overview prototype page`。
3. 在 PR 中说明改动目的、影响页面和验证方式。
4. 如果改动了界面或样式，请附截图。

## 范围控制

- 不要提交 `node_modules`、构建产物或本地平台配置目录。
- 不要把真实密钥、账号信息或客户专有内容提交进仓库。
