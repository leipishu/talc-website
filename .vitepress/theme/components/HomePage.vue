<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import BrandMark from "./BrandMark.vue";
import BrandWordmark from "./BrandWordmark.vue";
import CompareWidget from "./CompareWidget.vue";
import DemoEmbed from "./DemoEmbed.vue";
import UiIcon from "./UiIcon.vue";
import { useLocale } from "../useLocale";

const { isEn, path } = useLocale();
const rootRef = ref<HTMLElement | null>(null);
const liveAnchor = ref<HTMLElement | null>(null);
const shouldMountDemo = ref(false);
const parallax = ref(0);

let revealObserver: IntersectionObserver | null = null;
let demoObserver: IntersectionObserver | null = null;
let rafId = 0;

const COPY = {
  zh: {
    slogan: "一个全能的Markdown编辑器",
    ctaDemo: "在线体验 Demo",
    ctaDocs: "阅读使用文档",
    modesEyebrow: "THREE MODES",
    modesTitle: "三种模式，三种做事的心境",
    modesDesc:
      "切换模式时，各自的标签、窗格布局、缓冲区和撤销栈都会原样保留。每个模式最多可以分成四个窗格。",
    modes: [
      {
        tag: "BLOG",
        icon: "blog",
        title: "博客模式",
        forWho: "适合：维护 Hugo、Hexo、VitePress 等仓库的写作者",
        desc: "直接打开静态站点仓库。文章库、封面、站点控制台与 Git 就在编辑器旁边。",
        points: [
          { icon: "layers", text: "草稿 / 已发布 / 页面 / 仓库文件分栏" },
          { icon: "check", text: "发布前死链、缺图与 TODO 检查" },
          { icon: "server", text: "站点控制台与内置开发服务器预览" },
          { icon: "graph", text: "Git 变更、提交图与封面工作台" },
        ],
        foot: "6 种站点框架",
        linkLabel: "了解博客模式",
        link: "/modes/blog",
      },
      {
        tag: "NOTES",
        icon: "notes",
        title: "笔记模式",
        forWho: "适合：长期积累双链笔记与个人知识库",
        desc: "打开一个普通 Markdown 文件夹，就能获得双链、反链、图谱、日记与历史快照。",
        points: [
          { icon: "link", text: "双链、别名、块引用与整篇嵌入" },
          { icon: "graph", text: "全局 / 局部关系图谱与筛选" },
          { icon: "search", text: "运算符搜索、标签层级与全部替换" },
          { icon: "book", text: "日记、模板、历史快照与回收站" },
        ],
        foot: "32 篇示例笔记",
        linkLabel: "了解笔记模式",
        link: "/modes/notes",
      },
      {
        tag: "SIMPLE",
        icon: "simple",
        title: "简单模式",
        forWho: "适合：打开单个文件，写完就走",
        desc: "没有侧栏与工具面板，只有标题栏和干净的纸面；需要时随时切到三视图或导出。",
        points: [
          { icon: "file", text: "零干扰单文件编辑与标签分屏" },
          { icon: "bolt", text: "直观视图格式栏与 / 斜杠菜单" },
          { icon: "download", text: "导出 PDF / Word / HTML / Markdown" },
          { icon: "layers", text: "直观 / 混合 / 源码三视图共用撤销栈" },
        ],
        foot: "3 种编辑视图",
        linkLabel: "了解简单模式",
        link: "/modes/simple",
      },
    ],
    demoPlaceholder: "正在准备内嵌实时演示…",
    featuresEyebrow: "BUILT FOR WRITERS",
    featuresTitle: "不只是编辑器，是完整的写作流水线",
    featuresDesc:
      "从第一行草稿到仓库提交、站点构建与成稿导出，不必在终端、文件管理器和四五个软件之间来回切换。",
    features: [
      {
        title: "三种视图，同一份文件",
        desc: "源码、混合、直观共用同一个编辑器与撤销栈，切换不改写标记、不丢光标位置。",
        meta: "Ctrl+E",
        link: "/modes/views",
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
      },
      {
        title: "把排版好的内容带走",
        desc: "导出 Markdown、HTML、Word 与 PDF。纸张、页边距、目录、行高、代码高亮都能在预览里调好再导出。",
        meta: "PDF · DOCX · HTML",
        link: "/features/export",
      },
    ],
    more: "了解更多 →",
    ctaTitle: "先在浏览器里试试，也可以直接下载桌面版",
    ctaDesc: "Windows x64 安装包已在 GitHub Releases 提供下载，支持选择正式版或叠加 Beta / Alpha 通道。",
    ctaBandDemo: "打开完整演示页",
    ctaDownload: "前往下载桌面版",
  },
  en: {},
  en: {
    slogan: "An all-in-one Markdown editor",
    ctaDemo: "Try the live demo",
    ctaDocs: "Read the docs",
    modesEyebrow: "THREE MODES",
    modesTitle: "Three modes, three ways to work",
    modesDesc:
      "Each mode keeps its own tabs, pane layout, buffers and undo stack when you switch. Up to four panes per mode.",
    modes: [
      {
        tag: "BLOG",
        icon: "blog",
        title: "Blog mode",
        forWho: "Best for: writers maintaining Hugo, Hexo or VitePress repositories",
        desc: "Open a static site repository directly. Article library, covers, site console and Git live next to the editor.",
        points: [
          { icon: "layers", text: "Drafts / Published / Pages / Repo files groups" },
          { icon: "check", text: "Preflight checks for broken links, images & TODOs" },
          { icon: "server", text: "Site console and built-in dev server preview" },
          { icon: "graph", text: "Git changes, commit graph and cover workbench" },
        ],
        foot: "6 site frameworks",
        linkLabel: "Explore blog mode",
        link: "/modes/blog",
      },
      {
        tag: "NOTES",
        icon: "notes",
        title: "Notes mode",
        forWho: "Best for: long-term wikilink notes and personal knowledge bases",
        desc: "Open any plain Markdown folder and get wikilinks, backlinks, a graph, daily notes and snapshots.",
        points: [
          { icon: "link", text: "Wikilinks, aliases, block refs & embeds" },
          { icon: "graph", text: "Global / local graph with filters" },
          { icon: "search", text: "Operator search, tag tree & replace-all" },
          { icon: "book", text: "Daily notes, templates, snapshots & trash" },
        ],
        foot: "32 sample notes",
        linkLabel: "Explore notes mode",
        link: "/modes/notes",
      },
      {
        tag: "SIMPLE",
        icon: "simple",
        title: "Simple mode",
        forWho: "Best for: opening one file and finishing it",
        desc: "No sidebar or tool panels — just a title bar and a clean page, with three views and export when you need them.",
        points: [
          { icon: "file", text: "Distraction-free single-file editing" },
          { icon: "bolt", text: "Format bar and slash menu in WYSIWYG" },
          { icon: "download", text: "Export PDF / Word / HTML / Markdown" },
          { icon: "layers", text: "Three views sharing one undo stack" },
        ],
        foot: "3 editor views",
        linkLabel: "Explore simple mode",
        link: "/modes/simple",
      },
    ],
    demoPlaceholder: "Preparing the live demo…",
    featuresEyebrow: "BUILT FOR WRITERS",
    featuresTitle: "More than an editor — a complete writing pipeline",
    featuresDesc:
      "From the first draft to commits, site builds and finished exports, without juggling a terminal, a file manager and four other apps.",
    features: [
      {
        title: "Three views, one file",
        desc: "Source, hybrid and WYSIWYG share one editor and undo stack. Switching never rewrites markup or loses your cursor.",
        meta: "Ctrl+E",
        link: "/modes/views",
      },
      {
        title: "Front-matter forms & editable tables",
        desc: "Edit front-matter as a form while comments, key order and quotes stay intact. Edit Markdown tables like real tables.",
        meta: "TOML / YAML",
        link: "/features/editing",
      },
      {
        title: "Math, diagrams & canvas",
        desc: "KaTeX, Mermaid and a canvas whiteboard load on demand, with a MathLive panel and form-based diagram editing.",
        meta: "KaTeX · Mermaid",
        link: "/features/blocks",
      },
      {
        title: "Git built into the writing window",
        desc: "Stage, side-by-side diffs, branches and merges, a commit graph and inline line-level change markers.",
        meta: "libgit2 + git",
        link: "/features/git",
      },
      {
        title: "Six site frameworks, one console",
        desc: "Detects Hugo, Hexo, VitePress, VuePress, Docusaurus and Astro, with config forms, a theme market and preflight checks built in.",
        meta: "Site console",
        link: "/features/site",
      },
      {
        title: "Take your writing anywhere",
        desc: "Export Markdown, HTML, Word and PDF. Tune paper, margins, TOC, line height and code highlighting in the preview first.",
        meta: "PDF · DOCX · HTML",
        link: "/features/export",
      },
    ],
    more: "Learn more →",
    ctaTitle: "Try it in the browser, or download the desktop app",
    ctaDesc:
      "Windows x64 installers are available on GitHub Releases, with optional Beta and Alpha preview channels.",
    ctaBandDemo: "Open the full demo",
    ctaDownload: "Download desktop app",
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));

function onScroll(): void {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    const y = window.scrollY || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    parallax.value = reduce ? 0 : Math.min(y * 0.1, 56);
  });
}

onMounted(() => {
  const root = rootRef.value;
  if (root && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => revealObserver?.observe(el));
  } else {
    root?.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
  }

  demoObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        shouldMountDemo.value = true;
        demoObserver?.disconnect();
      }
    },
    { rootMargin: "600px 0px" },
  );
  if (liveAnchor.value) demoObserver.observe(liveAnchor.value);

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  revealObserver?.disconnect();
  demoObserver?.disconnect();
  window.removeEventListener("scroll", onScroll);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <div ref="rootRef" class="talc-home">
    <!-- 首屏：花体字大标题 + 绿色标语，右侧无背景晶体（全站唯一允许的光晕在晶体背后） -->
    <section id="overview" class="talc-hero">
      <div class="talc-wrap talc-hero__inner">
        <div class="talc-hero__copy">
          <h1 class="talc-hero__brand">
            <BrandWordmark :height="148" class="talc-hero__wordmark" />
          </h1>
          <p class="talc-hero__slogan">{{ copy.slogan }}</p>
          <div class="talc-hero__actions">
            <a class="talc-hero__btn talc-hero__btn--primary" :href="path('/demo')">
              {{ copy.ctaDemo }}
            </a>
            <a class="talc-hero__btn talc-hero__btn--ghost" :href="path('/guide/')">
              {{ copy.ctaDocs }}
            </a>
            <a
              class="talc-hero__btn talc-hero__btn--text"
              href="https://github.com/leipishu/Talc"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div class="talc-hero__visual" aria-hidden="true">
          <div class="talc-hero__halo" />
          <div
            class="talc-hero__crystal-wrap"
            :style="{ transform: `translate3d(0, ${parallax}px, 0)` }"
          >
            <BrandMark :size="320" class="talc-hero__crystal" />
          </div>
        </div>
      </div>
    </section>

    <!-- 三种模式：全宽浅色带 -->
    <section id="modes" class="talc-band talc-band--soft">
      <div class="talc-wrap">
        <div class="talc-section__head talc-section__head--center" data-reveal>
          <p class="talc-eyebrow">{{ copy.modesEyebrow }}</p>
          <h2>{{ copy.modesTitle }}</h2>
          <p>{{ copy.modesDesc }}</p>
        </div>
        <div class="talc-mode-grid">
          <a
            v-for="(mode, index) in copy.modes"
            :key="mode.tag"
            class="talc-mode-card"
            data-reveal
            :style="{ '--reveal-delay': `${index * 70}ms` }"
            :href="path(mode.link)"
          >
            <div class="talc-mode-card__head">
              <div class="talc-mode-card__top">
                <span class="talc-mode-card__icon"><UiIcon :kind="mode.icon" :size="20" /></span>
                <span class="talc-mode-card__tag">{{ mode.tag }}</span>
              </div>
              <h3>{{ mode.title }}</h3>
              <p class="talc-mode-card__for">
                <UiIcon kind="check" :size="12" />
                <span>{{ mode.forWho }}</span>
              </p>
            </div>
            <div class="talc-mode-card__body">
              <p class="talc-mode-card__desc">{{ mode.desc }}</p>
              <ul class="talc-mode-card__points">
                <li v-for="point in mode.points" :key="point.text">
                  <UiIcon :kind="point.icon" :size="13" />
                  <span>{{ point.text }}</span>
                </li>
              </ul>
              <div class="talc-mode-card__foot">
                <span class="talc-mode-card__stat">{{ mode.foot }}</span>
                <span class="talc-mode-card__more">
                  {{ mode.linkLabel }} <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- 内嵌实时演示 -->
    <section id="live-demo" ref="liveAnchor" class="talc-section talc-section--live" data-reveal>
      <div class="talc-wrap">
        <ClientOnly>
          <DemoEmbed v-if="shouldMountDemo" full-page-link="/demo" />
          <div v-else class="talc-live-placeholder">
            <BrandMark :size="36" />
            <p>{{ copy.demoPlaceholder }}</p>
          </div>
        </ClientOnly>
      </div>
    </section>

    <!-- 功能 Bento -->
    <section id="features" class="talc-section">
      <div class="talc-wrap">
        <div class="talc-section__head talc-section__head--center" data-reveal>
          <p class="talc-eyebrow">{{ copy.featuresEyebrow }}</p>
          <h2>{{ copy.featuresTitle }}</h2>
          <p>{{ copy.featuresDesc }}</p>
        </div>
        <div class="talc-bento">
          <a
            v-for="(item, index) in copy.features"
            :key="item.title"
            class="talc-bento__card"
            data-reveal
            :style="{ '--reveal-delay': `${(index % 3) * 70}ms` }"
            :href="path(item.link)"
          >
            <span class="talc-bento__top">
              <span class="talc-bento__meta">{{ item.meta }}</span>
              <span class="talc-bento__index">{{ String(index + 1).padStart(2, "0") }}</span>
            </span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="talc-bento__more">{{ copy.more }}</span>
          </a>
        </div>
      </div>
    </section>

    <CompareWidget />

    <!-- 底部 CTA -->
    <section class="talc-section talc-section--cta">
      <div class="talc-wrap">
        <div class="talc-cta-band" data-reveal>
          <div>
            <h2>{{ copy.ctaTitle }}</h2>
            <p>{{ copy.ctaDesc }}</p>
          </div>
          <div class="talc-cta-band__actions">
            <a class="talc-hero__btn talc-hero__btn--primary" :href="path('/demo')">
              {{ copy.ctaBandDemo }}
            </a>
            <a class="talc-hero__btn talc-hero__btn--ghost" :href="path('/download')">
              {{ copy.ctaDownload }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.talc-home {
  width: 100%;
}
/* ── 首屏 ── */
.talc-hero {
  padding: 72px 0 48px;
  scroll-margin-top: calc(var(--vp-nav-height) + 16px);
}
.talc-hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 40px;
  align-items: center;
  min-height: 440px;
}
.talc-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.talc-hero__brand {
  margin: 0;
  padding: 0;
  border: none;
  line-height: 0;
}
.talc-hero__wordmark {
  color: var(--vp-c-text-1);
  animation: talcHeroIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
}
:global(.dark) .talc-hero__wordmark {
  color: #ffffff;
}
.talc-hero__slogan {
  margin: 16px 0 0;
  font-size: clamp(23px, 2.9vw, 36px);
  line-height: 1.24;
  font-weight: 650;
  letter-spacing: -0.022em;
  color: var(--vp-c-brand-1);
  animation: talcHeroIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
}
.talc-hero__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 36px;
  animation: talcHeroIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}
.talc-hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 18px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
  border: 1px solid transparent;
  transition:
    transform 90ms var(--talc-ease),
    background 140ms var(--talc-ease),
    border-color 140ms var(--talc-ease);
}
.talc-hero__btn:active {
  transform: scale(0.97);
}
.talc-hero__btn--primary {
  background: var(--talc-accent-base);
  color: #fff;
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
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
  color: var(--vp-c-text-1);
}
.talc-hero__btn--text {
  color: var(--vp-c-text-2);
  padding: 0 8px;
}
.talc-hero__btn--text:hover {
  color: var(--vp-c-text-1);
}

.talc-hero__visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 340px;
  animation: talcHeroVisualIn 1s cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
}
.talc-hero__halo {
  position: absolute;
  width: min(480px, 96%);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(158, 190, 164, 0.3) 0%,
    rgba(94, 122, 102, 0.11) 40%,
    transparent 70%
  );
  pointer-events: none;
}
:global(:root:not(.dark)) .talc-hero__halo {
  background: radial-gradient(
    circle,
    rgba(94, 122, 102, 0.22) 0%,
    rgba(94, 122, 102, 0.08) 42%,
    transparent 70%
  );
}
.talc-hero__crystal-wrap {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  will-change: transform;
}
.talc-hero__crystal {
  width: clamp(200px, 25vw, 310px);
  height: auto;
  filter: drop-shadow(0 26px 44px rgba(0, 0, 0, 0.34));
  animation: talcFloat 7s ease-in-out infinite alternate;
}

/* ── 通用区块 ── */
.talc-section--live {
  padding-top: 76px;
}

/* ── 三模式卡片：更大的卡片、图标、背景强调 ── */
.talc-mode-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.talc-mode-card {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  overflow: hidden;
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease);
}
.talc-mode-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
}
.talc-mode-card__head {
  padding: 22px 24px 18px;
  background: color-mix(in srgb, var(--vp-c-brand-soft) 60%, var(--vp-c-bg));
  border-bottom: 1px solid var(--vp-c-divider);
}
.talc-mode-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.talc-mode-card__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-brand-1);
}
.talc-mode-card__tag {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
}
.talc-mode-card h3 {
  margin: 16px 0 8px;
  font-size: 23px;
  font-weight: 650;
  letter-spacing: -0.015em;
  border: none;
  padding: 0;
}
.talc-mode-card__for {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.talc-mode-card__for :deep(.talc-ui-icon) {
  color: var(--vp-c-brand-1);
  margin-top: 2px;
  flex: none;
}
.talc-mode-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 18px 24px 20px;
}
.talc-mode-card__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.talc-mode-card__points {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.talc-mode-card__points li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}
.talc-mode-card__points :deep(.talc-ui-icon) {
  color: var(--vp-c-brand-1);
  margin-top: 3px;
  flex: none;
}
.talc-mode-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}
.talc-mode-card__stat {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.talc-mode-card__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.talc-mode-card__more span {
  transition: transform 200ms var(--talc-ease);
}
.talc-mode-card:hover .talc-mode-card__more span {
  transform: translateX(3px);
}

/* ── 内嵌演示占位 ── */
.talc-live-placeholder {
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--vp-c-text-3);
  border: 1px dashed var(--vp-c-border);
  border-radius: 12px;
  font-size: 13px;
}

/* ── 功能 Bento ── */
.talc-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.talc-bento__card {
  display: flex;
  flex-direction: column;
  padding: 22px 24px 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease),
    background 180ms var(--talc-ease);
}
.talc-bento__card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
  background: var(--vp-c-bg-elv);
}
.talc-bento__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.talc-bento__meta {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  color: var(--vp-c-brand-1);
}
.talc-bento__index {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.talc-bento__card h3 {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.01em;
  border: none;
  padding: 0;
}
.talc-bento__card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  flex: 1;
}
.talc-bento__more {
  margin-top: 18px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

/* ── 底部 CTA ── */
.talc-section--cta {
  padding-top: 72px;
}
.talc-cta-band {
  padding: 30px 34px;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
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
  font-weight: 650;
  letter-spacing: -0.015em;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}
.talc-cta-band p {
  margin: 0;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}
.talc-cta-band__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* ── 滚动显现与首屏入场（Apple 产品页式缓动） ── */
@keyframes talcHeroIn {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes talcHeroVisualIn {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes talcFloat {
  from {
    transform: translateY(-6px) rotate(-1.2deg);
  }
  to {
    transform: translateY(8px) rotate(1.2deg);
  }
}

@media (max-width: 980px) {
  .talc-hero__inner {
    grid-template-columns: 1fr;
    text-align: center;
    min-height: 0;
  }
  .talc-hero__copy {
    align-items: center;
  }
  .talc-hero__visual {
    min-height: 240px;
    order: -1;
  }
  .talc-hero__crystal {
    width: 176px;
  }
  .talc-hero__wordmark {
    height: 100px !important;
    width: 177px !important;
  }
  .talc-mode-grid,
  .talc-bento,
  .talc-vs {
    grid-template-columns: 1fr;
  }
  .talc-section {
    padding-top: 64px;
    padding-bottom: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .talc-hero__wordmark,
  .talc-hero__slogan,
  .talc-hero__actions,
  .talc-hero__visual,
  .talc-hero__crystal {
    animation: none !important;
  }
  .talc-hero__crystal-wrap {
    transform: none !important;
  }
  .talc-mode-card,
  .talc-bento__card,
  .talc-vs__card {
    transition: none;
  }
}
</style>
