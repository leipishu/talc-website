# Vercel 部署与独立 CI / 部署 Action 操作手册

本文说明官网的 Vercel 部署结构、主仓与子模块各自独立的 CI / 部署工作流，以及**必须由你本人在 Vercel 或 GitHub 页面上完成的操作**。

> 约定：AI 或本地脚本不会调用 Vercel API，也不会替你点 Vercel 的按钮。以下所有 Vercel 侧操作均留给你手动完成。

---

## 1. 部署架构总览

官网产物由两部分组成，部署在同一个域名、同一个静态目录下：

- 根路径 `/`、`/guide/...`、`/modes/...`：VitePress 生成的静态页面（`.vitepress/dist`）。
- 子路径 `/demo-app/`：用 `vite build`（`TALC_DEMO_BASE=/demo-app/`）从 **Talc 应用源码** 构建出的完整前端工作台，外加 `public/demo-preview/` 预览页。

因为 iframe 地址是 `/demo-app/?demo=...`，它与外层页面**完全同源**，所以 `postMessage`（切模式、切主题、ready 通知）可以直接用，没有任何跨域限制。

内嵌 Demo **从不提交预编译产物进仓库**：每次构建或部署都现场从 Talc 最新源码打包。同时，应用侧 CI（`.github/workflows/ci.yml`）内置了 `demo-consistency` 必过门禁（静态契约 + 无头 Chrome 运行时冒烟），保证应用改样式或改功能后 Demo 不脱节。

---

## 2. CI / 部署工作流各自独立

| 工作流文件                                           | 所在仓库   | 触发条件                                    | 做什么                                                                                                                                                 |
| ---------------------------------------------------- | ---------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `leipishu/Talc` `.github/workflows/ci.yml`           | 主仓       | 非纯网站变更                                | 应用检查与测试；新增 **`demo-consistency`** job（所有 `web=true` 的非草稿 PR / push 必跑），纳入 `ci-pass` 必需聚合检查                                |
| `leipishu/Talc` `.github/workflows/website.yml`      | 主仓       | 子模块指针 `talc-website` 或该工作流变更    | 跑官网一致性静态检查、构建内嵌 Demo + VitePress 并上传 `talc-website-dist` artifact；`deploy` job 仅手动 `workflow_dispatch` 勾选 `deploy=true` 才执行 |
| `leipishu/Talc` `.github/workflows/website-sync.yml` | 主仓       | 主仓 main 上应用前端 / 样式 / Demo 路径变更 | 配置了 Secret `VERCEL_DEPLOY_HOOK` 时 POST 到 Vercel Deploy Hook，触发直接导入 `talc-website` 的项目重新构建上线（未配置则只输出 notice 并成功退出）   |
| `talc-website` `.github/workflows/ci.yml`            | 官网子模块 | 子模块仓 push / PR 到 main                  | 拉取最新 `leipishu/Talc` 源码，跑应用侧静态契约 + 运行时冒烟 + 完整构建验证                                                                            |

同时，主仓 `.github/workflows/ci.yml` 的 `changes` 规则做了隔离：

- 纯 `talc-website/**`（gitlink 变更）或 `.github/workflows/website.yml` 变更时，输出 `site=true`，保持 `web=false`、`rust=false`、`code=false`，并跳过 `fast` job——**不会触发 30 分钟的 Rust 测试与 Windows 打包**；
- 不用顶层 `paths-ignore` 跳整份 workflow，因此分支保护要求的 `ci-pass` 状态检查依然会正常返回 `success`，不会卡在 Pending。

---

## 3. Vercel 导入方式：推荐直接导入子模块仓 `leipishu/talc-website`

### 为什么导入主仓时 Root Directory 看不到 `talc-website`

`talc-website` 在主仓中是 git submodule，Git 树里记录的是一条 gitlink（mode `160000`），不是普通目录：

```bash
$ git ls-tree HEAD talc-website
160000 commit <子模块提交 SHA>	talc-website
```

Vercel 的 Root Directory 选择器只列出仓库中的普通目录，不会展开 submodule，所以即使子模块已经推送，选择器里也不会出现 `talc-website`。这是预期行为，不是推送失败。

### 方式 A（推荐）：直接导入 `leipishu/talc-website`，Root Directory 保持 `./`

- Vercel 只克隆 `talc-website`；`scripts/build-site.mjs` 在父目录找不到 Talc 源码时，会自动 `git clone` `https://github.com/leipishu/Talc.git` 到 `.cache/talc-source`，再安装应用前端依赖、以 `TALC_DEMO_BASE=/demo-app/` 构建内嵌 Demo，最后构建 VitePress 并把 Demo 合并进 `.vitepress/dist/demo-app/`。
- 克隆的 Talc 版本由 `.talc-demo-ref`（当前为 `main`）或 Vercel 环境变量 `TALC_DEMO_REF` 决定，**不需要手动设置 `TALC_SOURCE_DIR`**。
- `talc-website/vercel.json` 已经写好 `framework: vitepress`、`installCommand`、`buildCommand: node scripts/build-site.mjs`、`outputDirectory: .vitepress/dist`，导入后不需要改任何构建设置。
- 唯一代价：Vercel 的 Git 集成只监听 `talc-website` 仓库的 push，**主仓应用更新不会自动触发重新部署**。仓库已提供主仓 `.github/workflows/website-sync.yml`：主仓 main 上应用前端 / 样式 / Demo 路径变更且配置了 Secret `VERCEL_DEPLOY_HOOK` 时，会自动 POST 到 Vercel Deploy Hook 触发官网重建（见第 4 节末尾）。配置后即可达到与方式 B 相同的自动同步效果。

### 方式 B：导入主仓 `leipishu/Talc`，Root Directory 手动指定 `talc-website`

- 如果仍希望由主仓 push 直接触发 Vercel 自动构建：在 Configure Project 的 Root Directory 里尝试直接键入 `talc-website`（部分 Vercel 界面版本允许手动输入）。如果当前界面只能从目录树选择且不列出子模块，不要卡在这里，改用方式 A。
- 这种方式下 `scripts/build-site.mjs` 直接使用同一次 checkout 中父目录的 Talc 源码构建 Demo，应用样式或 Demo 代码更新后 Vercel 会自动重新部署，不需要 Deploy Hook。
- 选择器里看不到 `talc-website` 通常也意味着 Vercel 不会把该子模块当作可构建根目录，强行设置后构建可能失败，因此**默认推荐方式 A**。

---

## 4. 需要你本人完成的操作：Vercel Git 集成（以推荐的方式 A 为例）

### 前置准备（必须先把提交推到 GitHub）

Vercel 只能从 GitHub 远端拉代码，本地 commit 不会自动同步。请按以下顺序推送，避免主仓里的子模块指针（gitlink）指向远端尚不存在的提交：

```bash
# 1) 先推送子模块（主仓的 gitlink 会引用这里的提交，CI 检出子模块时才不会失败）
cd talc-website
git push origin main

# 2) 再推送主仓（包含内嵌 Demo 支持代码、ci.yml 隔离与一致性门禁脚本）
cd ..
git push origin main
```

> 例外：如果本次子模块改动依赖主仓新增的脚本或检查规则（例如首次接入 `tools/check-demo-consistency.mjs`），先把主仓的应用改动推上去（暂不含新的子模块指针），再推子模块，最后推主仓的子模块指针提交。

### 在 Vercel 控制台逐步操作

1. **登录 Vercel**：打开 <https://vercel.com>，用 GitHub 账号 `leipishu` 登录；首次使用时按提示安装 **Vercel GitHub App**，并授予访问 `talc-website`（以及 `Talc`）仓库的权限。
2. **新建项目**：点右上角 **Add New… → Project**。
3. **选择仓库**：在 Import Git Repository 列表找到 **`leipishu/talc-website`**，点 **Import**。
4. **Root Directory 保持 `./`**：不要修改，也不要选成 `talc-website`（导入的已经是子模块仓本身）。
5. **核对构建设置**：Vercel 会自动识别 Framework Preset 为 **`VitePress`**。展开 **Build and Output Settings** 核对与 `talc-website/vercel.json` 一致即可（不必手动覆盖，写在这里仅供核对）：
   - Framework Preset：`VitePress`
   - Install Command：`pnpm install --frozen-lockfile`
   - Build Command：`node scripts/build-site.mjs`
   - Output Directory：`.vitepress/dist`
6. **检查 Node 版本**：Environment Variables 可以留空；如果构建日志提示 Node 版本过低，到 **Project Settings → General → Node.js Version** 选择 `22.x`（仓库 `engines` 要求 `>=20`）。如需把内嵌 Demo 固定到某个分支或 commit，可添加 `TALC_DEMO_REF`。
7. **点击 Deploy**：首次部署约需 3~6 分钟（要克隆 `leipishu/Talc`、安装主仓与子模块两套依赖、打包 Talc 前端，再打 VitePress）。
   - 若克隆 Talc 失败，先确认 `leipishu/Talc` 为 Public；若日志提示 `ERR_PNPM_IGNORED_BUILDS`，可在 Environment Variables 添加 `CI=true` 或告知我排查。
8. **验收线上站点**：部署成功后打开分配的 `https://<project-name>.vercel.app`：
   - 首页向下滚动到 **LIVE DEMO「在浏览器里打开 Talc」**，确认内嵌工作台加载并显示晶体启动幕布消失；
   - 点击分段按钮切换 博客 / 笔记 / 简单，点击「切换为浅色外观」，点「新窗口打开 ↗」；
   - 访问 `/demo`、`/guide/`、`/modes/blog`、`/download` 检查链接与排版。
9. **自定义域名（可选）**：如有域名，到 **Project Settings → Domains** 添加并按 Vercel 提示配置 DNS CNAME；没有的话用 `.vercel.app` 二级域名即可。

### 让主仓应用更新自动同步到官网（Deploy Hook，方式 A 建议配置）

如果使用方式 A 且不配置本节，主仓 `src/` 更新后，线上内嵌 Demo 会停留在上一次官网构建时的 Talc 版本，直到下次 `talc-website` 有推送。

**Vercel 侧（你本人操作）**：

1. 打开项目 → **Settings → Git → Deploy Hooks**；
2. 点 **Create Hook**：Hook Name 填 `talc-main-sync`，Git Branch 填 `main`，点 Create Hook；
3. 复制生成的 Hook URL（形如 `https://api.vercel.com/v1/integrations/deploy/prj_xxx/xxx`）。

**GitHub 侧（你本人操作）**：

1. 打开主仓 `leipishu/Talc` → **Settings → Secrets and variables → Actions → Secrets**；
2. 点 **New repository secret**：Name 填 `VERCEL_DEPLOY_HOOK`，Value 粘贴 Hook URL。

之后主仓 main 上 `src/**`、`public/demo-preview/**`、`index.html`、`vite.config.*`、`package.json`、`pnpm-lock.yaml`、`tools/**` 变更时，`.github/workflows/website-sync.yml` 会 POST 该 Hook，Vercel 用 `talc-website` main 最新提交加 Talc main 最新源码重新构建上线。未配置该 Secret 时工作流只输出一条 notice 并成功退出，不会报红。

> **若你选了方式 B（导入主仓并成功指定 Root Directory）**：不要配置 `VERCEL_DEPLOY_HOOK`，否则主仓一次 push 会触发两次部署。

---

## 5. 备选 / 进阶：用 GitHub Actions 独立部署 Action 部署到 Vercel

仓库里已经写好两套可独立工作的 Vercel CLI 部署 Action：

- `talc-website/.github/workflows/deploy.yml`（子模块仓自己的 `deploy` 工作流）；
- `Talc` 主仓 `.github/workflows/website.yml` 里的 `deploy` job（手动触发时生效）。

它们默认**不会自动部署**（只有手动 `workflow_dispatch` 或显式设置 `WEBSITE_AUTO_DEPLOY=true` 才运行）。如果你同时开了 Vercel Git 集成（推荐），日常推送由 Vercel 自动部署，**不建议再打开 `WEBSITE_AUTO_DEPLOY`**，否则会同一提交部署两次；使用方式 A + `VERCEL_DEPLOY_HOOK` 时同理，也不要打开 `WEBSITE_AUTO_DEPLOY`。

### 需要你在 Vercel 页面获取的三项凭据

1. **`VERCEL_TOKEN`（放 GitHub Secrets）**
   - 你本人打开 <https://vercel.com/account/settings/tokens>（Team 账号则选对应 Scope）；
   - 点 **Create Token**，名字例如 `github-actions-talc-website`，过期时间按需选；
   - 复制生成的 Token 字符串（只显示一次）。
2. **`VERCEL_ORG_ID` 与 `VERCEL_PROJECT_ID`（放 GitHub Variables）**
   - `VERCEL_PROJECT_ID`：Vercel 项目 → **Settings → General → Project ID** 直接复制；
   - `VERCEL_ORG_ID`（个人账号也是 Account/Team ID）：右上角头像 → **Account Settings → General → Your ID / Team ID**；或者在你本地终端跑 `npx vercel login` 后 `npx vercel link` 链接该项目，打开生成的 `.vercel/project.json` 读取 `"orgId"` 与 `"projectId"` 两个字段（此方法一次拿全，推荐）。

### 填进 GitHub 仓库设置（你本人操作）

到 GitHub 仓库 **Settings → Secrets and variables → Actions** 页面：

- **Secrets** 标签 → **New repository secret**：名称 `VERCEL_TOKEN`，粘贴上面第 1 步的 Token。
- **Variables** 标签 → **New repository variable**，分别新建：
  - `VERCEL_ORG_ID`
  - `VERCEL_PROJECT_ID`
  - （可选）`TALC_DEMO_REF`：希望内嵌 Demo 基于哪个 Talc 分支/commit 构建，默认 `main`。

### 触发部署

- 到仓库 **Actions** 标签 → 左侧选 **`deploy`** 工作流 → 右侧 **Run workflow** 下拉 → 选择 `target` 为 `production`（正式部署）或 `preview`（预览链接）→ 点击绿色 Run workflow。
- 工作流会先检查三项凭据是否齐全，缺失时给出明确报错提示，然后执行 `vercel pull` → `vercel build`（内部调用 `scripts/build-site.mjs` 构建内嵌 Demo）→ `vercel deploy --prebuilt` 完成部署，并在运行摘要里输出部署 URL。

---

## 6. Demo 与应用样式/功能一致性的 CI 保证机制

`tools/check-demo-consistency.mjs`（静态，秒级）与 `tools/demo-smoke.mjs`（无头 Chrome，约 40~60 秒）同时跑在：

1. 主仓 `ci.yml` 的 `demo-consistency` job（所有前端代码/样式/脚本变更的 PR 与 main push 必跑，并纳入 `ci-pass`）；
2. 主仓 `website.yml` 与 `talc-website` 的 `ci.yml`（官网构建前校验）。

具体拦截以下漂移：

- 前端 `src/ipc/` 新增或改名了 IPC 命令，而 `src/demo/` 没有对应 mock handler（演示面板静默失效）；
- `src/demo/` 残留了 Rust `generate_handler!` 中已删除/改名的 mock 键；
- 官网 `DemoEmbed.vue` 与应用 `bridge.ts` 的 `talc-demo-mode` / `talc-demo-theme` / `talc-demo-ready` 协议脱节；
- 官网 `custom.css` 的 `--talc-*` 核心基色与 `src/styles/tokens.css` 最新基色不一致（强制提醒同步官网皮肤令牌）；
- 演示库笔记双链断链（刻意保留的 `城市/夜间灯光数据` 除外）、`#小节` / `^块` 锚点不存在、缺图（草稿刻意演示缺图除外）、新增博客文章未挂进 VFS、初始会话指向不存在的文件；
- 官网文案与视觉约定：禁止「本地优先 / local-first」表达，中英文宣传标语必须为「一个全能的Markdown编辑器」/「An all-in-one Markdown editor」，全站自定义页脚 `SiteFooter.vue` 必须包含 DECLAUDE 声明与宣传标语（不得保留旧文案「文件永远属于你」），首页只保留原有单层全局导航（不得添加第二层分区导航或大数字指标带），对比区必须是独立的互动对比组件 `CompareWidget.vue`（左侧固定 Talc、右侧选择对手、下方展示对比结果，双方均显示应用图标，不再保留旧矩阵表格），按钮等组件保持 Talc 应用风格（9px 圆角，不用胶囊按钮，只借鉴苹果的动效曲线与过渡），全站只允许首屏晶体背后一处光晕（`.talc-hero__halo`），标题栏必须使用官方花体字 `BrandWordmark`，无背景晶体图标、英文站 17 个页面与内嵌 Demo 的 `lang` 参数齐全；
- 布局约定：在线演示页 `demo.md` / `en/demo.md` 使用 `talc-wide` 布局，与主页保持相同的 1240px 版心宽度（应用内源码预览在纸面宽度小于 620px 时会自动收起，版心过窄会导致「拉出预览」无法展开）；
- 运行时实测：三模式 `?demo=` 挂载、页面计算的 `--bg-canvas` / `--bg-bar` 颜色与 `tokens.css` 一致、postMessage 免刷新切三种模式、视图切换菜单切到源码、浅色/深色切换后计算背景色正确变化、封面工作台缩略图真实加载且站点地址为 `/images/...`、Git 提交图历史完整无悬空泳道、全程零未捕获异常、零 `console.error`、零「演示环境暂未实现的 IPC 命令」警告。

本地随时可手动执行：

```bash
pnpm check:demo     # 静态契约检查
pnpm test:demo      # 构建 + 无头 Chrome 运行时冒烟（可加环境变量 TALC_DEMO_BASE=/demo-app/ 测试官网子路径形态）
```
