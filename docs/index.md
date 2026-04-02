---
layout: home

hero:
  name: 星盘原型门户
  text: 用项目和迭代管理 HTML 原型
  tagline: 面向产品、研发和测试的轻量展示站。每个功能页同时放功能说明、原型页面和本次改动标注。
  image:
    src: /logo.svg
    alt: Prototype Portal
  actions:
    - theme: brand
      text: 查看示例项目
      link: /projects/nebula/
    - theme: alt
      text: 看维护方式
      link: /guide/workflow

features:
  - title: 项目 / 迭代 / 功能
    details: 用目录和文档页面组织项目，总览页放项目背景，迭代页放交付范围，功能页放详细说明。
  - title: 直接挂原型 HTML
    details: 原型本身仍然是独立 HTML 文件，不需要重型设计平台，也不需要额外服务端。
  - title: 标注本次修改
    details: 用 Driver.js 对页面局部做框选和备注，评审时一眼看出本次变更。
  - title: 一键部署到 Cloudflare / Vercel
    details: 仓库已经附带 `wrangler.jsonc` 和 `vercel.json`，公开到 GitHub 后即可直接接入托管平台。
---

## 示例空间

<div class="portal-grid">
  <div class="portal-card">
    <h3><a href="/projects/nebula/">星盘投放中台</a></h3>
    <p>演示一个按项目、迭代、功能管理的原型门户。包含两个功能页和两张原型 HTML 页面。</p>
    <div class="meta">项目状态：活跃中 · 当前迭代：2026 Sprint 06</div>
  </div>

  <div class="portal-card">
    <h3><a href="/guide/workflow">维护说明</a></h3>
    <p>说明如何新增项目、补迭代记录、挂原型文件，以及怎么给变更加标注。</p>
    <div class="meta">适合产品、设计和研发协同维护</div>
  </div>
</div>
