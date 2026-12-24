<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import BrandMark from "./BrandMark.vue";
import BrandWordmark from "./BrandWordmark.vue";
import DemoEmbed from "./DemoEmbed.vue";
import { useLocale } from "../useLocale";

const { isEn, path } = useLocale();
const rootRef = ref<HTMLElement | null>(null);
const liveAnchor = ref<HTMLElement | null>(null);
const shouldMountDemo = ref(false);
let revealObserver: IntersectionObserver | null = null;
let demoObserver: IntersectionObserver | null = null;

const COPY = {
  zh: {
    slogan: "一个全能的Markdown编辑器",
    ctaDemo: "在线体验 Demo",
    ctaDocs: "阅读使用文档",
    facts: [
      { title: "三种模式 · 三种视图", sub: "各自独立的会话与撤销栈" },
      { title: "纯本地文件", sub: "不经过云端数据库" },
      { title: "MIT OR Apache-2.0", sub: "开源可审查" },
    ],
    modesEyebrow: "THREE MODES",
    modesTitle: "三种模式，三种做事的心境",
    modesDesc:
      "切换模式时，各自的标签、窗格布局、缓冲区和撤销栈都会原样保留。每个模式最多可以分成四个窗格。",
    modes: [
      {
        tag: "BLOG",
        title: "博客模式",
        desc: "直接打开 Hugo、Hexo、VitePress 等仓库。文章库、封面、站点控制台与 Git 就在编辑器旁边。",
        points: ["草稿 / 已发布 / 页面分栏", "发布前死链与缺图检查", "内置开发服务器预览"],
        link: "/modes/blog",
      },
      {
        tag: "NOTES",
        title: "笔记模式",
        desc: "打开一个普通 Markdown 文件夹，就能获得双链、反链、图谱、日记与历史快照。",
        points: ["双链、别名、块引用与嵌入", "全局 / 局部关系图谱", "搜索运算符与改名联动"],
        link: "/modes/notes",
      },
      {
        tag: "SIMPLE",
        title: "简单模式",
        desc: "只想打开一个文件写完就走？没有侧栏与工具面板，只有标题栏和干净的纸面。",
        points: ["零干扰的单文件视图", "斜杠菜单与富文本复制", "一键导出 PDF / Word / HTML"],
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
    ctaTitle: "先在浏览器里试试，再决定要不要装进电脑",
    ctaDesc: "桌面版尚未发布安装包，你可以直接运行源码，或在在线演示里把三种模式完整点一遍。",
    ctaBandDemo: "打开完整演示页",
    ctaDownload: "查看下载状态",
    more: "查看文档 →",
  },
  en: {
    slogan: "An all-in-one Markdown editor",
    ctaDemo: "Try the live demo",
    ctaDocs: "Read the docs",
    facts: [
      { title: "3 modes · 3 views", sub: "Independent sessions & undo stacks" },
      { title: "Plain local files", sub: "No cloud database" },
      { title: "MIT OR Apache-2.0", sub: "Open source & auditable" },
    ],
    modesEyebrow: "THREE MODES",
    modesTitle: "Three modes, three ways to work",
    modesDesc:
      "Each mode keeps its own tabs, pane layout, buffers and undo stack when you switch. Up to four panes per mode.",
    modes: [
      {
        tag: "BLOG",
        title: "Blog mode",
        desc: "Open a Hugo, Hexo or VitePress repository directly. Article library, covers, site console and Git live next to the editor.",
        points: [
          "Drafts / Published / Pages groups",
          "Preflight checks for broken links & images",
          "Built-in dev server preview",
        ],
        link: "/modes/blog",
      },
      {
        tag: "NOTES",
        title: "Notes mode",
        desc: "Open any plain Markdown folder and get wikilinks, backlinks, a graph, daily notes and snapshots.",
        points: [
          "Wikilinks, aliases, block refs & embeds",
          "Global / local relationship graph",
          "Search operators & rename propagation",
        ],
        link: "/modes/notes",
      },
      {
        tag: "SIMPLE",
        title: "Simple mode",
        desc: "Just need to finish one file and leave? No sidebar or tool panels — only a title bar and a clean page.",
        points: [
          "Distraction-free single-file view",
          "Slash menu & rich-text copy",
          "One-click export to PDF / Word / HTML",
        ],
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
    ctaTitle: "Try it in the browser first",
    ctaDesc:
      "No installer has been released yet. Run from source, or explore all three modes in the live demo right now.",
    ctaBandDemo: "Open the full demo",
    ctaDownload: "Check download status",
    more: "Read docs →",
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));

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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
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
});

onBeforeUnmount(() => {
  revealObserver?.disconnect();
  demoObserver?.disconnect();
});
</script>

<template>
  <div ref="rootRef" class="talc-home">
    <section class="talc-hero">
      <div class="talc-hero__inner">
        <div class="talc-hero__copy">
          <h1 class="talc-hero__brand">
            <BrandWordmark :height="132" class="talc-hero__wordmark" />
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
          <ul class="talc-hero__facts">
            <li v-for="fact in copy.facts" :key="fact.title">
              <strong>{{ fact.title }}</strong>
              <span>{{ fact.sub }}</span>
            </li>
          </ul>
        </div>

        <div class="talc-hero__visual" aria-hidden="true">
          <div class="talc-hero__halo" />
          <BrandMark :size="320" class="talc-hero__crystal" />
        </div>
      </div>
    </section>

    <section class="talc-section">
      <div class="talc-section__head" data-reveal>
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
          <div class="talc-mode-card__top">
            <span class="talc-mode-card__tag">{{ mode.tag }}</span>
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

    <section ref="liveAnchor" class="talc-section talc-section--live" data-reveal>
      <ClientOnly>
        <DemoEmbed v-if="shouldMountDemo" full-page-link="/demo" />
        <div v-else class="talc-live-placeholder">
          <BrandMark :size="36" />
          <p>{{ copy.demoPlaceholder }}</p>
        </div>
      </ClientOnly>
    </section>

    <section class="talc-section">
      <div class="talc-section__head" data-reveal>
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
          <span class="talc-bento__meta">{{ item.meta }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
          <span class="talc-bento__more">{{ copy.more }}</span>
        </a>
      </div>
    </section>

    <section class="talc-cta-band" data-reveal>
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

/* ── 首屏：左侧花体字大标题 + 标语，右侧无背景晶体（全站唯一允许的光晕在晶体背后） ── */
.talc-hero {
  padding: 68px 0 48px;
}
.talc-hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 40px;
  align-items: center;
  min-height: 460px;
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
  margin: 14px 0 0;
  font-size: clamp(22px, 2.7vw, 34px);
  line-height: 1.25;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--vp-c-brand-1);
  animation: talcHeroIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
}
.talc-hero__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 34px;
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
.talc-hero__facts {
  list-style: none;
  padding: 0;
  margin: 36px 0 0;
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
  animation: talcHeroIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 260ms both;
}
.talc-hero__facts li {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.talc-hero__facts strong {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.talc-hero__facts span {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.talc-hero__visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 360px;
  animation: talcHeroVisualIn 1s cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
}
.talc-hero__halo {
  position: absolute;
  width: min(500px, 96%);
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
.talc-hero__crystal {
  position: relative;
  z-index: 1;
  width: clamp(200px, 26vw, 320px);
  height: auto;
  filter: drop-shadow(0 26px 44px rgba(0, 0, 0, 0.34));
  animation: talcFloat 7s ease-in-out infinite alternate;
}

/* ── 通用区块 ── */
.talc-section {
  padding: 54px 0 20px;
}
.talc-section__head {
  max-width: 700px;
  margin-bottom: 26px;
}
.talc-eyebrow {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  margin: 0 0 10px;
}
.talc-section__head h2 {
  margin: 0;
  font-size: clamp(24px, 2.9vw, 34px);
  letter-spacing: -0.022em;
  line-height: 1.22;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}
.talc-section__head p:not(.talc-eyebrow) {
  margin: 12px 0 0;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

/* ── 三模式卡片 ── */
.talc-mode-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.talc-mode-card {
  display: block;
  padding: 22px 22px 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease),
    background 180ms var(--talc-ease);
}
.talc-mode-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
  background: var(--vp-c-bg-elv);
}
.talc-mode-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.talc-mode-card__tag {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
}
.talc-mode-card__arrow {
  color: var(--vp-c-text-3);
  transition: transform 200ms var(--talc-ease);
}
.talc-mode-card:hover .talc-mode-card__arrow {
  transform: translateX(3px);
}
.talc-mode-card h3 {
  margin: 14px 0 8px;
  font-size: 19px;
  font-weight: 650;
  border: none;
  padding: 0;
}
.talc-mode-card__desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.78;
  color: var(--vp-c-text-2);
}
.talc-mode-card ul {
  margin: 14px 0 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  line-height: 1.9;
}

/* ── 内嵌演示区块 ── */
.talc-section--live {
  padding-top: 42px;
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
  border-radius: 12px;
  font-size: 13px;
}

/* ── 功能 Bento ── */
.talc-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.talc-bento__card {
  display: flex;
  flex-direction: column;
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease),
    background 180ms var(--talc-ease);
}
.talc-bento__card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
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
  font-size: 16px;
  font-weight: 650;
  border: none;
  padding: 0;
}
.talc-bento__card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.78;
  color: var(--vp-c-text-2);
  flex: 1;
}
.talc-bento__more {
  margin-top: 16px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* ── 底部 CTA ── */
.talc-cta-band {
  margin: 56px 0 24px;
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
  font-size: 21px;
  font-weight: 650;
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
  gap: 8px;
  flex-wrap: wrap;
}

/* ── 滚动显现与首屏入场（Apple 产品页式缓动） ── */
[data-reveal] {
  opacity: 0;
  transform: translateY(22px);
  transition:
    opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0ms);
}
[data-reveal].is-revealed {
  opacity: 1;
  transform: none;
}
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
  .talc-hero__facts {
    justify-content: center;
  }
  .talc-hero__visual {
    min-height: 260px;
    order: -1;
  }
  .talc-hero__crystal {
    width: 180px;
  }
  .talc-hero__wordmark {
    height: 92px !important;
    width: 163px !important;
  }
  .talc-mode-grid,
  .talc-bento {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .talc-hero__wordmark,
  .talc-hero__slogan,
  .talc-hero__actions,
  .talc-hero__facts,
  .talc-hero__visual,
  .talc-hero__crystal {
    animation: none !important;
  }
  [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .talc-mode-card,
  .talc-bento__card {
    transition: none;
  }
}
</style>
