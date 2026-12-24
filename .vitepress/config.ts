import { defineConfig } from "vitepress";

const talcDemoOrigin = process.env.TALC_DEMO_ORIGIN || "http://127.0.0.1:5183";

export default defineConfig({
  lang: "zh-CN",
  title: "Talc",
  titleTemplate: "Talc · 为长期写作与真实仓库而生的 Markdown 工作台",
  description:
    "Talc 是一个开源的本地优先 Markdown 编辑器：博客、笔记、单文件三种模式，源码、混合、直观三种视图，内置 Git、站点控制台与双链索引。",
  base: process.env.VP_BASE || "/",
  cleanUrls: true,
  appearance: "dark",
  srcExclude: ["README.md", "docs/**"],
  lastUpdated: false,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/brand/logo.svg" }],
    ["meta", { name: "theme-color", content: "#1b1b1d" }],
    [
      "meta",
      { property: "og:title", content: "Talc · 博客、笔记与单文件，在同一个 Markdown 工作台" },
    ],
    [
      "meta",
      {
        property: "og:description",
        content:
          "本地优先、开源的 Markdown 编辑器。直接在浏览器里体验真实的博客、笔记与简单模式演示。",
      },
    ],
  ],
  themeConfig: {
    logo: "/brand/logo.svg",
    siteTitle: "Talc",
    nav: [
      { text: "指南", link: "/guide/" },
      {
        text: "三种模式",
        items: [
          { text: "博客模式", link: "/modes/blog" },
          { text: "笔记模式", link: "/modes/notes" },
          { text: "简单模式", link: "/modes/simple" },
          { text: "三种编辑视图", link: "/modes/views" },
        ],
      },
      {
        text: "功能文档",
        items: [
          { text: "编辑与表格", link: "/features/editing" },
          { text: "公式、图表与白板", link: "/features/blocks" },
          { text: "站点控制台与发布", link: "/features/site" },
          { text: "Git 版本管理", link: "/features/git" },
          { text: "导出为 PDF / Word / HTML", link: "/features/export" },
          { text: "外观、快捷键与设置", link: "/features/settings" },
        ],
      },
      { text: "在线演示", link: "/demo", activeMatch: "^/demo" },
      { text: "下载", link: "/download", activeMatch: "^/download" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "开始使用",
          items: [
            { text: "快速上手", link: "/guide/" },
            { text: "工作区与多模式", link: "/guide/workspace" },
            { text: "键盘快捷键", link: "/guide/keyboard" },
            { text: "常见问题", link: "/guide/faq" },
          ],
        },
      ],
      "/modes/": [
        {
          text: "模式与视图",
          items: [
            { text: "博客模式", link: "/modes/blog" },
            { text: "笔记模式", link: "/modes/notes" },
            { text: "简单模式", link: "/modes/simple" },
            { text: "三种编辑视图", link: "/modes/views" },
          ],
        },
      ],
      "/features/": [
        {
          text: "深入功能",
          items: [
            { text: "编辑、表单与表格", link: "/features/editing" },
            { text: "公式、图表与白板", link: "/features/blocks" },
            { text: "笔记高级能力", link: "/modes/notes#笔记进阶能力" },
            { text: "站点控制台与发布检查", link: "/features/site" },
            { text: "Git 版本管理", link: "/features/git" },
            { text: "导出", link: "/features/export" },
            { text: "外观与设置", link: "/features/settings" },
          ],
        },
      ],
    },
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一篇", next: "下一篇" },
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "回到顶部",
    darkModeSwitchLabel: "主题外观",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
          modal: {
            noResultsText: "没有找到相关结果",
            resetButtonTitle: "清空查询",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },
    socialLinks: [{ icon: "github", link: "https://github.com/leipishu/Talc" }],
    footer: {
      message: "开源许可证 MIT OR Apache-2.0 · 本地优先，文件永远属于你",
      copyright: "© 2026 Talc Contributors",
    },
  },
  vite: {
    server: {
      proxy: {
        // 本地开发时把 /demo-app/ 代理给 Talc 自己的 Vite 开发服务器（同样以 base=/demo-app/ 启动），
        // 使官网页面里的 iframe 与外层页面同源，postMessage 与 localStorage 均正常工作。
        "/demo-app": {
          target: talcDemoOrigin,
          changeOrigin: true,
          ws: true,
        },
      },
    },
  },
});
