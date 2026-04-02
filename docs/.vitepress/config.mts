import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '原型门户',
  description: '按项目和迭代展示 HTML 原型与功能变更的轻量门户',
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#10233d' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/' },
      { text: '维护说明', link: '/guide/workflow' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '维护说明',
          items: [
            { text: '内容组织方式', link: '/guide/workflow' },
            { text: '部署与开源', link: '/guide/deployment' },
            { text: 'Cloudflare Pages 部署', link: '/guide/cloudflare-pages' }
          ]
        }
      ],
      '/projects/nebula/': [
        {
          text: '星盘投放中台',
          items: [
            { text: '项目总览', link: '/projects/nebula/' },
            { text: '2026 Sprint 06', link: '/projects/nebula/iterations/sprint-06' }
          ]
        },
        {
          text: '功能原型',
          items: [
            { text: '投放概览增强', link: '/projects/nebula/features/campaign-overview' },
            { text: '素材审核工作台', link: '/projects/nebula/features/review-workbench' }
          ]
        }
      ]
    },
    search: {
      provider: 'local'
    },
    footer: {
      message: '集中管理项目、迭代、功能说明与 HTML 原型，让评审和交付信息保持在同一入口。',
      copyright: `© ${new Date().getFullYear()} 星盘原型门户 · 基于 VitePress 与 Driver.js 构建`
    }
  }
})
