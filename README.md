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
  config.ts                 # 站点元数据、中英双语 locales、导航/侧栏、本地搜索、/demo-app 开发代理
  theme/
    Layout.vue              # 标题栏：晶体图标 + 官方花体字字标
    custom.css              # 主题令牌覆盖（--talc-* 基色受一致性脚本门禁保护）与苹果式下拉/滚动动效
    components/             # BrandMark（无背景晶体）、BrandWordmark（官方花体字，内联矢量）、
                            # DemoEmbed（内嵌实时演示）、HomePage（首页）、
                            # CompareWidget + EditorIcon（互动对比：左侧 Talc、右侧选择、下方结果与图标）、
                            # SiteFooter（全站页脚：宣传标语 + DECLAUDE 声明）、UiIcon（内联实心图标）、
                            # DownloadView（下载页：GitHub 直链 + Alpha/Beta 勾选最新版 + Alpha 确认弹窗）、
                            # ChangelogView（更新日志）、AlphaDownloadConfirm（Alpha 下载确认弹窗）
    layouts/                # TalcBlank（全宽首页）、TalcDoc（文档阅读布局）、TalcWide（演示页，与首页同 1240px 版心）
    useLocale.ts            # 中英双语路径与语言判定
    releaseModel.ts         # 版本通道/semver 排序/开关过滤纯函数（附 releaseModel.test.mjs 单测）
  releases.json             # 构建前由 scripts/fetch-releases.mjs 写入的 GitHub Releases 快照
public/brand/               # 官方资源：logo.svg（九切面应用图标）、crystal.svg（无背景晶体）、wordmark.svg（花体字）
scripts/                    # 构建编排（build-site.mjs 先刷新 releases 快照）、本地联调与快照拉取脚本
guide/ modes/ features/     # 中文使用文档
en/                         # 英文站点与完整英文文档（/en/，内嵌 Demo 自动切换英文 UI）
index.md demo.md download.md changelog.md   # 中文站根页面；对应英文页在 en/ 下（download.md / changelog.md）
docs/vercel.md              # Vercel 与 CI/CD 部署操作手册（不参与页面构建）
```

> 视觉与文案约束已写入应用仓 `tools/check-demo-consistency.mjs`：禁止「本地优先 / local-first」表达、全站只允许首屏晶体背后一处光晕、中英文标语必须为「一个全能的Markdown编辑器」/「An all-in-one Markdown editor」、英文页面与内嵌语言参数齐全。
