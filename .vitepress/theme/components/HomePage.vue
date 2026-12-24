<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import BrandMark from "./BrandMark.vue";
import DemoEmbed from "./DemoEmbed.vue";

const liveAnchor = ref<HTMLElement | null>(null);
const shouldMountDemo = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        shouldMountDemo.value = true;
        observer?.disconnect();
      }
    },
    { rootMargin: "600px 0px" },
  );
  if (liveAnchor.value) observer.observe(liveAnchor.value);
});

onBeforeUnmount(() => observer?.disconnect());

const modes = [
  {
    tag: "BLOG",
    title: "博客模式",
    desc: "直接打开 Hugo、Hexo、VitePress 等仓库。文章库、封面、站点控制台与 Git 就在编辑器旁边。",
    points: ["草稿 / 已发布 / 页面分栏", "发布前死链与缺图检查", "内置开发服务器预览"],
    link: "/modes/blog",
    accent: "#6d937a",
  },
  {
    tag: "NOTES",
    title: "笔记模式",
    desc: "打开一个普通 Markdown 文件夹，就能获得双链、反链、图谱、日记与历史快照。",
    points: ["双链、别名、块引用与嵌入", "全局 / 局部关系图谱", "搜索运算符与改名联动"],
    link: "/modes/notes",
    accent: "#7e93b5",
  },
  {
    tag: "SIMPLE",
    title: "简单模式",
    desc: "只想打开一个文件写完就走？没有侧栏与工具面板，只有标题栏和干净的纸面。",
    points: ["零干扰的单文件视图", "斜杠菜单与富文本复制", "一键导出 PDF / Word / HTML"],
    link: "/modes/simple",
    accent: "#b08d6b",
  },
];

const features = [
  {
    title: "三种视图，同一份文件",
    desc: "源码、混合、直观共用同一个编辑器与撤销栈，切换不改写标记、不丢光标位置。",
    meta: "Ctrl+E",
    link: "/modes/views",
    size: "wide",
  },
  {
    title: "属性表单与可编辑表格",
    desc: "front-matter 用表单改字段，注释、键序和引号原样保留；Markdown 表格像表格一样编辑。",
    meta: "TOML / YAML",
    link: "/features/editing",
  },
  {
    title: "公式、图表与白板",
    desc: "KaTeX、Mermaid 与 canvas 白板按需加载，支持 MathLive 面板与表单化图表编辑。",
    meta: "KaTeX · Mermaid",
    link: "/features/blocks",
  },
  {
    title: "Git 长在写作窗口里",
    desc: "暂存、并排差异、分支与合并、提交图泳道，以及编辑器里的当前行增删基线提示。",
    meta: "libgit2 + git",
    link: "/features/git",
  },
  {
    title: "六种站点框架，一站管理",
    desc: "识别 Hugo、Hexo、VitePress、VuePress、Docusaurus、Astro，配置表单、主题市场与发布检查内置。",
    meta: "站点控制台",
    link: "/features/site",
    size: "wide",
  },
  {
    title: "把排版好的内容带走",
    desc: "导出 Markdown、HTML、Word 与 PDF。纸张、页边距、目录、行高、代码高亮都能在预览里调好再导出。",
    meta: "PDF · DOCX · HTML",
    link: "/features/export",
  },
];
</script>

<template>
  <div class="talc-home">
    <section class="talc-hero">
      <div class="talc-hero__glow" aria-hidden="true" />
      <div class="talc-hero__inner">
        <div class="talc-hero__copy">
          <div class="talc-hero__pill">
            <BrandMark :size="16" />
            <span>开源 · 本地优先 · MIT OR Apache-2.0</span>
          </div>
          <h1 class="talc-hero__title">
            写博客，记笔记，<br />
            <span class="talc-hero__title-accent talc-hero__title-line2"
              >只用一个 Markdown 工作台。</span
            >
          </h1>
          <p class="talc-hero__lead">
            Talc 直接编辑你仓库里的
            <code>.md</code>
            文件：三种模式互不干扰，三种视图随心切换，Git、静态站点、导出和双链索引都在同一个窗口里。
          </p>
          <div class="talc-hero__actions">
            <a class="talc-hero__btn talc-hero__btn--primary" :href="withBase('/demo')"
              >立即在线体验</a
            >
            <a class="talc-hero__btn talc-hero__btn--ghost" :href="withBase('/guide/')"
              >阅读使用文档</a
            >
            <a
              class="talc-hero__btn talc-hero__btn--text"
              href="https://github.com/leipishu/Talc"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
          <ul class="talc-hero__facts">
            <li><strong>纯本地文件</strong><span>没有云端数据库</span></li>
            <li><strong>3 模式 × 3 视图</strong><span>独立会话与撤销栈</span></li>
            <li><strong>Tauri 2 + Rust</strong><span>SolidJS 与 12 个 Rust crate</span></li>
          </ul>
        </div>

        <div class="talc-hero__preview" aria-label="Talc 工作台界面示意">
          <div class="mock-window">
            <div class="mock-window__bar">
              <div class="mock-window__dots"><i /><i /><i /></div>
              <div class="mock-window__brand"><BrandMark :size="14" /> Talc</div>
              <div class="mock-window__modes">
                <span class="is-on">博客</span><span>笔记</span><span>简单</span>
              </div>
              <div class="mock-window__right">⌘ K</div>
            </div>
            <div class="mock-window__body">
              <div class="mock-window__side">
                <p class="mock-window__side-label">文章库</p>
                <div class="mock-item is-active"><i />十五分钟生活圈.md</div>
                <div class="mock-item"><i />街道界面.md</div>
                <div class="mock-item"><i />笔记到长文.md</div>
                <p class="mock-window__side-label">草稿</p>
                <div class="mock-item is-draft"><i />巷弄里的记忆地图</div>
                <div class="mock-item is-draft"><i />迁移到本地</div>
                <p class="mock-window__side-label">Git 变更 · 3</p>
                <div class="mock-git"><b>M</b> fifteen-minute-city.md</div>
                <div class="mock-git"><b>M</b> hugo.toml</div>
                <div class="mock-git"><b>A</b> pocket-park.svg</div>
              </div>
              <div class="mock-window__editor">
                <div class="mock-window__tabs">
                  <span class="is-on">十五分钟生活圈</span><span>街道界面</span>
                  <em>源码 ▾</em>
                </div>
                <div class="mock-window__content">
                  <p class="mock-h1">十五分钟生活圈</p>
                  <p class="mock-p">
                    一座城市是否宜居，不看地图上的环线，而看一个人下班之后，愿不愿意在附近多走十分钟。
                  </p>
                  <div class="mock-quote">十五分钟是时间的上限，不是半径的定律。</div>
                  <p class="mock-p">
                    街道的界面比车道更影响脚步：<span class="mock-link">[[城市/街道界面]]</span>
                    里记录了三种立面的对比。
                  </p>
                  <div class="mock-preview-lines"><i /><i /><i /></div>
                </div>
              </div>
            </div>
          </div>
          <div class="talc-hero__float-card">
            <span class="talc-dot-ok" /> 发布前检查通过 · 0 错误 0 警告
          </div>
        </div>
      </div>
    </section>

    <section class="talc-section">
      <div class="talc-section__head">
        <p class="talc-eyebrow">THREE MODES</p>
        <h2>三种模式，三种做事的心境</h2>
        <p>
          切换模式时，各自的标签、窗格布局、缓冲区和撤销栈都会原样保留。每个模式最多可以分成四个窗格。
        </p>
      </div>
      <div class="talc-mode-grid">
        <a v-for="mode in modes" :key="mode.tag" class="talc-mode-card" :href="withBase(mode.link)">
          <div class="talc-mode-card__top">
            <span class="talc-mode-card__tag" :style="{ color: mode.accent }">{{ mode.tag }}</span>
            <span class="talc-mode-card__arrow">→</span>
          </div>
          <h3>{{ mode.title }}</h3>
          <p class="talc-mode-card__desc">{{ mode.desc }}</p>
          <ul>
            <li v-for="point in mode.points" :key="point">{{ point }}</li>
          </ul>
        </a>
      </div>
    </section>

    <section ref="liveAnchor" class="talc-section talc-section--live">
      <ClientOnly>
        <DemoEmbed v-if="shouldMountDemo" full-page-link="/demo" />
        <div v-else class="talc-live-placeholder">
          <BrandMark :size="32" />
          <p>正在准备内嵌实时演示…</p>
        </div>
      </ClientOnly>
    </section>

    <section class="talc-section">
      <div class="talc-section__head">
        <p class="talc-eyebrow">BUILT FOR WRITERS</p>
        <h2>不只是编辑器，是完整的写作流水线</h2>
        <p>
          从第一行草稿到仓库提交、站点构建与成稿导出，不必在终端、文件管理器和四五个软件之间来回切换。
        </p>
      </div>
      <div class="talc-bento">
        <a
          v-for="item in features"
          :key="item.title"
          class="talc-bento__card"
          :class="{ 'talc-bento__card--wide': item.size === 'wide' }"
          :href="withBase(item.link)"
        >
          <span class="talc-bento__meta">{{ item.meta }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
          <span class="talc-bento__more">查看文档 →</span>
        </a>
      </div>
    </section>

    <section class="talc-cta-band">
      <div>
        <h2>先在浏览器里试试，再决定要不要装进电脑</h2>
        <p>桌面版尚未发布安装包，你可以直接运行源码，或在在线演示里把三种模式完整点一遍。</p>
      </div>
      <div class="talc-cta-band__actions">
        <a class="talc-hero__btn talc-hero__btn--primary" :href="withBase('/demo')"
          >打开完整演示页</a
        >
        <a class="talc-hero__btn talc-hero__btn--ghost" :href="withBase('/download')"
          >查看下载状态</a
        >
      </div>
    </section>
  </div>
</template>

<style scoped>
.talc-home {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 24px 48px;
}
.talc-hero {
  position: relative;
  padding: 72px 0 56px;
}
.talc-hero__glow {
  position: absolute;
  top: -60px;
  left: -10%;
  right: 10%;
  height: 420px;
  background: radial-gradient(ellipse at 30% 40%, rgba(94, 122, 102, 0.2), transparent 65%);
  pointer-events: none;
  z-index: -1;
}
.talc-hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: 48px;
  align-items: center;
}
.talc-hero__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px 5px 8px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  margin-bottom: 22px;
}
.talc-hero__title {
  margin: 0;
  font-size: clamp(30px, 3.6vw, 44px);
  line-height: 1.2;
  letter-spacing: -0.035em;
  font-weight: 750;
  color: var(--vp-c-text-1);
}
.talc-hero__title-line2 {
  white-space: nowrap;
}
@media (max-width: 560px) {
  .talc-hero__title-line2 {
    white-space: normal;
  }
}
.talc-hero__title-accent {
  color: var(--vp-c-brand-1);
}
.talc-hero__lead {
  margin: 22px 0 0;
  font-size: 16px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
  max-width: 540px;
}
.talc-hero__lead code {
  font-size: 13.5px;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
}
.talc-hero__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 30px;
}
.talc-hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  border: 1px solid transparent;
  transition:
    transform 90ms ease,
    background 160ms ease,
    border-color 160ms ease;
}
.talc-hero__btn:active {
  transform: scale(0.97);
}
.talc-hero__btn--primary {
  background: var(--talc-accent-base);
  color: #fff;
  box-shadow: 0 8px 24px rgba(94, 122, 102, 0.32);
}
.talc-hero__btn--primary:hover {
  background: #6c8a74;
  color: #fff;
}
.talc-hero__btn--ghost {
  border-color: var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.talc-hero__btn--ghost:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-text-1);
}
.talc-hero__btn--text {
  color: var(--vp-c-text-2);
  padding: 0 10px;
}
.talc-hero__btn--text:hover {
  color: var(--vp-c-brand-1);
}
.talc-hero__facts {
  list-style: none;
  padding: 0;
  margin: 34px 0 0;
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
}
.talc-hero__facts li {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.talc-hero__facts strong {
  font-size: 13.5px;
  color: var(--vp-c-text-1);
}
.talc-hero__facts span {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.mock-window {
  border-radius: 14px;
  overflow: hidden;
  background: #1c1c1e;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.45),
    0 4px 16px rgba(0, 0, 0, 0.3);
  color: #e7e7ec;
  font-size: 11.5px;
}
.mock-window__bar {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 36px;
  padding: 0 12px;
  background: #232325;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
.mock-window__dots {
  display: flex;
  gap: 5px;
}
.mock-window__dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3a3a3c;
}
.mock-window__brand {
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  font-size: 12px;
}
.mock-window__modes {
  display: flex;
  gap: 2px;
  margin-left: 8px;
  background: #1c1c1e;
  padding: 2px;
  border-radius: 6px;
}
.mock-window__modes span {
  padding: 2px 9px;
  border-radius: 4px;
  color: #a1a1a6;
  font-size: 11px;
}
.mock-window__modes span.is-on {
  background: #303032;
  color: #f5f5f7;
}
.mock-window__right {
  margin-left: auto;
  color: #6e6e73;
  font-size: 10.5px;
}
.mock-window__body {
  display: grid;
  grid-template-columns: 172px 1fr;
  min-height: 340px;
}
.mock-window__side {
  background: #262628;
  padding: 12px 9px;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}
.mock-window__side-label {
  margin: 8px 6px 5px;
  font-size: 10px;
  color: #8c8c91;
}
.mock-window__side-label:first-child {
  margin-top: 0;
}
.mock-item {
  padding: 5px 7px;
  border-radius: 5px;
  color: #d1d1d6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mock-item.is-active {
  background: rgba(94, 122, 102, 0.26);
  color: #f2f8ef;
}
.mock-item.is-draft {
  color: #9d9da3;
}
.mock-git {
  padding: 3px 7px;
  font-size: 10px;
  color: #a1a1a6;
  white-space: nowrap;
  overflow: hidden;
}
.mock-git b {
  color: #d9a15a;
  margin-right: 6px;
}
.mock-git:last-child b {
  color: #93b29a;
}
.mock-window__tabs {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 34px;
  padding: 0 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 11px;
  color: #8c8c91;
}
.mock-window__tabs span.is-on {
  color: #f5f5f7;
  border-bottom: 2px solid #8ba48f;
  padding: 10px 0 9px;
}
.mock-window__tabs em {
  margin-left: auto;
  font-style: normal;
  color: #93b29a;
  font-size: 10.5px;
}
.mock-window__content {
  padding: 18px 20px;
}
.mock-h1 {
  font-size: 19px;
  font-weight: 700;
  margin: 0 0 10px;
  color: #f5f5f7;
}
.mock-p {
  font-size: 12px;
  line-height: 1.85;
  color: #d1d1d6;
  margin: 8px 0;
}
.mock-quote {
  margin: 12px 0;
  padding: 8px 12px;
  border-left: 3px solid #5e7a66;
  background: rgba(94, 122, 102, 0.09);
  border-radius: 0 6px 6px 0;
  color: #dfe9e0;
  font-size: 12px;
}
.mock-link {
  color: #93b29a;
  background: rgba(147, 178, 154, 0.1);
  padding: 1px 4px;
  border-radius: 4px;
}
.mock-preview-lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}
.mock-preview-lines i {
  height: 7px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.055);
}
.mock-preview-lines i:nth-child(2) {
  width: 88%;
}
.mock-preview-lines i:nth-child(3) {
  width: 64%;
}
.talc-hero__float-card {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 0 22px;
  padding: 7px 13px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.talc-dot-ok {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6fa17c;
}

.talc-section {
  padding: 54px 0 20px;
}
.talc-section__head {
  max-width: 700px;
  margin-bottom: 28px;
}
.talc-eyebrow {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11.5px;
  letter-spacing: 0.12em;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  margin: 0 0 10px;
}
.talc-section__head h2 {
  margin: 0;
  font-size: clamp(24px, 3vw, 34px);
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}
.talc-section__head p:not(.talc-eyebrow) {
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.talc-mode-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.talc-mode-card {
  display: block;
  padding: 24px 24px 22px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 180ms cubic-bezier(0.32, 0.72, 0, 1),
    border-color 180ms ease,
    box-shadow 180ms ease;
}
.talc-mode-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.16);
}
.talc-mode-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.talc-mode-card__tag {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
}
.talc-mode-card__arrow {
  color: var(--vp-c-text-3);
}
.talc-mode-card h3 {
  margin: 14px 0 10px;
  font-size: 20px;
  border: none;
  padding: 0;
}
.talc-mode-card__desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.talc-mode-card ul {
  margin: 16px 0 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  line-height: 1.95;
}

.talc-section--live {
  padding-top: 44px;
}
.talc-live-placeholder {
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--vp-c-text-3);
  border: 1px dashed var(--vp-c-border);
  border-radius: 14px;
}

.talc-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.talc-bento__card {
  display: flex;
  flex-direction: column;
  padding: 22px 24px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    border-color 160ms ease,
    background 160ms ease;
}
.talc-bento__card--wide {
  grid-column: span 1;
}
.talc-bento__card:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-bg-elv);
}
.talc-bento__meta {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  color: var(--vp-c-brand-1);
  margin-bottom: 12px;
}
.talc-bento__card h3 {
  margin: 0 0 8px;
  font-size: 16.5px;
  border: none;
  padding: 0;
}
.talc-bento__card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  flex: 1;
}
.talc-bento__more {
  margin-top: 16px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.talc-cta-band {
  margin: 56px 0 24px;
  padding: 32px 36px;
  border-radius: 16px;
  background:
    radial-gradient(ellipse at 90% 10%, rgba(94, 122, 102, 0.28), transparent 60%),
    var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.talc-cta-band h2 {
  margin: 0 0 8px;
  font-size: 22px;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}
.talc-cta-band p {
  margin: 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.talc-cta-band__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
@media (max-width: 980px) {
  .talc-hero__inner {
    grid-template-columns: 1fr;
  }
  .talc-mode-grid,
  .talc-bento {
    grid-template-columns: 1fr;
  }
}
</style>
