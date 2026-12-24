# talc-website

Talc 的官方网站与中文文档站，使用 **VitePress 1.6 + Vue 3.5** 构建，自定义主题沿用 Talc 的设计令牌与官方九切面滑石 Logo。

页面内直接嵌入**真实的 Talc 前端工作台**（`/demo-app/` 子路径），支持博客 / 笔记 / 简单三种模式免刷新切换与深浅色外观切换，不是静态截图。

## 作为子模块工作

本仓库通常作为 `leipishu/Talc` 的 git submodule 放在主仓库根目录的 `talc-website/` 下：

```bash
# 克隆主仓（含子模块）
git clone --recursive https://github.com/leipishu/Talc.git
# 已克隆但未拉子模块时
git submodule update --init --recursive
```

## 本地开发

```bash
pnpm install

# 方式一：只调文档和页面样式（内嵌 iframe 需要有 Talc dev server 才能显示）
pnpm run dev

# 方式二（推荐）：一条命令同时拉起 Talc dev（5183，base=/demo-app/）与 VitePress dev（5174）
# VitePress 会把 /demo-app 同源代理到 5183，改应用代码和改官网热更新互不干扰
pnpm run dev:proxy-demo
```

方式二启动后访问 <http://127.0.0.1:5174>（文档首页）或 <http://127.0.0.1:5174/demo>（在线演示页）。

## 生产构建

```bash
pnpm run build
```

`scripts/build-site.mjs` 会依次完成：

1. 找到 Talc 应用源码：优先使用 `TALC_SOURCE_DIR` 环境变量，其次是本仓库的父目录（子模块宿主 checkout）；都不是 Talc 仓库时，自动浅克隆 `https://github.com/leipishu/Talc.git` 到 `.cache/talc-source`；
2. 确保 Talc 前端依赖已安装，以 `TALC_DEMO_BASE=/demo-app/` 构建内嵌演示包到 `.cache/demo-app`；
3. 执行 VitePress 构建到 `.vitepress/dist`；
4. 把内嵌演示包合并到 `.vitepress/dist/demo-app/`，并做完整性检查。

本地预览构建结果：`pnpm run preview`（端口 4174）。

## 测试与 CI

- `.github/workflows/ci.yml`：子模块独立 CI（PR 与 push 到 main 时，拉取最新 `leipishu/Talc` 源码，跑应用侧 Demo 一致性静态检查与无头 Chrome 运行时冒烟，再完整构建网站并校验产物）。
- `.github/workflows/deploy.yml`：子模块独立部署 Action（Vercel CLI 预构建部署，默认只在手动 `workflow_dispatch` 时运行）。
- Vercel 配置与**需要人工在 Vercel 控制台完成的操作步骤**见 [`docs/vercel.md`](./docs/vercel.md)。

## 目录结构

```text
.vitepress/
  config.ts                 # 站点元数据、导航、侧栏、本地搜索、/demo-app 开发代理
  theme/
    custom.css              # 主题令牌覆盖（--talc-* 基色受一致性脚本门禁保护）
    components/             # BrandMark（新 Logo）、DemoEmbed（内嵌实时演示）、HomePage
    layouts/                # TalcBlank（全宽布局）、TalcDoc（宽文档布局）
public/brand/               # 官方新 Logo（talc-app.svg 副本）与 favicon
scripts/                    # 构建编排与本地双服务联调脚本
guide/ modes/ features/     # 中文使用文档
index.md demo.md download.md
docs/vercel.md              # Vercel 与 CI/CD 部署操作手册（不参与页面构建）
```
