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
const activeSection = ref("overview");
const stuck = ref(false);
const parallax = ref(0);

let revealObserver: IntersectionObserver | null = null;
let demoObserver: IntersectionObserver | null = null;
let rafId = 0;

const DECLAUDE_URL = "https://github.com/leipishu/Talc/blob/main/DECLAUDE.md";

const COPY = {
  zh: {
    localnav: [
      { id: "overview", label: "概览" },
      { id: "modes", label: "三种模式" },
      { id: "live-demo", label: "在线演示" },
      { id: "features", label: "功能" },
      { id: "compare", label: "对比" },
      { id: "declaude", label: "DECLAUDE" },
    ],
    localnavDownload: "下载桌面版",
    slogan: "一个全能的Markdown编辑器",
    ctaDemo: "在线体验 Demo",
    ctaDocs: "阅读使用文档",
    metrics: [
      { value: "3", label: "种工作模式" },
      { value: "3", label: "种编辑视图" },
      { value: "6", label: "大静态站点框架" },
      { value: "5", label: "种导出格式" },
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
    more: "了解更多 →",
    compareEyebrow: "COMPARE",
    compareTitle: "Talc 与其他编辑器",
    compareDesc: "同样面对 Markdown 文件，Talc 把写作、仓库与发布放进同一个窗口。",
    compareColumns: ["能力", "Talc", "写作编辑器", "知识库", "代码编辑器", "在线文档"],
    compareSubColumns: [
      "",
      "",
      "Typora · iA Writer",
      "Obsidian · Logseq",
      "VS Code + 插件",
      "Notion · 语雀",
    ],
    compareRows: [
      ["直接编辑本地 .md 文件", "✓", "✓", "✓", "✓", "—"],
      ["博客仓库与静态站点管理", "✓", "—", "◐", "—", "—"],
      ["内置 Git 变更与提交图", "✓", "—", "—", "◐", "—"],
      ["双链、反链与关系图谱", "✓", "—", "✓", "◐", "◐"],
      ["属性表单与表格编辑", "✓", "◐", "◐", "◐", "—"],
      ["导出 PDF / Word / HTML", "✓", "◐", "◐", "◐", "◐"],
      ["完全离线、无需账号", "✓", "✓", "✓", "✓", "—"],
      ["开源可审查", "✓", "—", "◐", "✓", "—"],
    ],
    compareNote:
      "✓ 内置支持　◐ 部分支持或需插件　— 非默认能力。对比基于各类工具公开定位与默认能力，仅供参考。",
    vsTitle: "按你的工作方式看差异",
    vsCards: [
      {
        vs: "Talc vs Typora / iA Writer",
        tag: "写作编辑器",
        desc: "排版舒服，适合单篇写作；但不管仓库里的 Git、front-matter 与发布。Talc 在真实仓库里写，旁边就是变更、站点与发布检查。",
      },
      {
        vs: "Talc vs Obsidian / Logseq",
        tag: "知识库",
        desc: "双链、图谱与插件生态强；但博客发布与站点配置偏弱。Talc 打开普通 Markdown 文件夹，也能直接管理博客站点。",
      },
      {
        vs: "Talc vs VS Code + 插件",
        tag: "代码编辑器",
        desc: "自由、可扩展；但预览、属性、Git、发布要自己配齐插件。Talc 把这些做成内置能力，开箱即用。",
      },
      {
        vs: "Talc vs Notion / 语雀",
        tag: "在线文档",
        desc: "协作与托管方便；但数据在云端、格式受平台限制。Talc 只编辑本地纯文本，没有数据库与专有语法。",
      },
    ],
    ctaTitle: "先在浏览器里试试，再决定要不要装进电脑",
    ctaDesc: "桌面版尚未发布安装包，你可以直接运行源码，或在在线演示里把三种模式完整点一遍。",
    ctaBandDemo: "打开完整演示页",
    ctaDownload: "查看下载状态",
    declaude: {
      badge: "DECLAUDE",
      title: "DECLAUDE 强制政策",
      desc: "Talc 实行 DECLAUDE 强制政策：严禁使用 Claude、Claude Code 及任何 Anthropic 及其子公司的 AI 模型、产品与 Agent 参与本项目的任何贡献。提交 PR、补丁、Issue 或评论，即表示你声明贡献未使用上述被禁止的工具。",
      link: DECLAUDE_URL,
      linkText: "阅读完整政策 DECLAUDE.md ↗",
    },
  },
  en: {
    localnav: [
      { id: "overview", label: "Overview" },
      { id: "modes", label: "Modes" },
      { id: "live-demo", label: "Live demo" },
      { id: "features", label: "Features" },
      { id: "compare", label: "Compare" },
      { id: "declaude", label: "DECLAUDE" },
    ],
    localnavDownload: "Download",
    slogan: "An all-in-one Markdown editor",
    ctaDemo: "Try the live demo",
    ctaDocs: "Read the docs",
    metrics: [
      { value: "3", label: "work modes" },
      { value: "3", label: "editor views" },
      { value: "6", label: "static site frameworks" },
      { value: "5", label: "export formats" },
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
    more: "Learn more →",
    compareEyebrow: "COMPARE",
    compareTitle: "Talc vs. other editors",
    compareDesc:
      "For the same Markdown files, Talc puts writing, repository work and publishing in one window.",
    compareColumns: [
      "Capability",
      "Talc",
      "Writing editors",
      "Knowledge bases",
      "Code editors",
      "Online docs",
    ],
    compareSubColumns: [
      "",
      "",
      "Typora · iA Writer",
      "Obsidian · Logseq",
      "VS Code + plugins",
      "Notion · Yuque",
    ],
    compareRows: [
      ["Direct local .md editing", "✓", "✓", "✓", "✓", "—"],
      ["Blog repo & static site management", "✓", "—", "◐", "—", "—"],
      ["Built-in Git changes & commit graph", "✓", "—", "—", "◐", "—"],
      ["Wikilinks, backlinks & graph", "✓", "—", "✓", "◐", "◐"],
      ["Front-matter forms & table editing", "✓", "◐", "◐", "◐", "—"],
      ["Export PDF / Word / HTML", "✓", "◐", "◐", "◐", "◐"],
      ["Fully offline, no account", "✓", "✓", "✓", "✓", "—"],
      ["Open source & auditable", "✓", "—", "◐", "✓", "—"],
    ],
    compareNote:
      "✓ Built in　◐ Partial or via plugins　— Not a default capability. Based on each tool's public positioning and default capabilities; for reference only.",
    vsTitle: "See the difference by how you work",
    vsCards: [
      {
        vs: "Talc vs Typora / iA Writer",
        tag: "Writing editors",
        desc: "Comfortable typesetting for single documents, but no Git, front-matter or publishing workflow for repositories. Talc writes inside the real repo, with changes, site console and preflight checks beside you.",
      },
      {
        vs: "Talc vs Obsidian / Logseq",
        tag: "Knowledge bases",
        desc: "Strong wikilinks, graph and plugin ecosystems, but blog publishing and site configuration are weak. Talc opens any plain Markdown folder and also manages a blog site directly.",
      },
      {
        vs: "Talc vs VS Code + plugins",
        tag: "Code editors",
        desc: "Free and extensible, but preview, front-matter, Git and publishing each need their own plugins. Talc makes them built-in capabilities.",
      },
      {
        vs: "Talc vs Notion / Yuque",
        tag: "Online docs",
        desc: "Great for collaboration and hosting, but data lives in the cloud and formats are platform-bound. Talc edits local plain text only — no database, no proprietary syntax.",
      },
    ],
    ctaTitle: "Try it in the browser first",
    ctaDesc:
      "No installer has been released yet. Run from source, or explore all three modes in the live demo right now.",
    ctaBandDemo: "Open the full demo",
    ctaDownload: "Check download status",
    declaude: {
      badge: "DECLAUDE",
      title: "DECLAUDE Policy",
      desc: "Talc enforces the DECLAUDE policy: Claude, Claude Code and any Anthropic models, products or agents are strictly prohibited from contributing to this project in any way. Submitting a PR, patch, issue or review certifies that the contribution did not use any prohibited tool.",
      link: DECLAUDE_URL,
      linkText: "Read the full policy (DECLAUDE.md) ↗",
    },
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));

function onScroll(): void {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    const y = window.scrollY || 0;
    stuck.value = y > 12;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    parallax.value = reduce ? 0 : Math.min(y * 0.1, 56);
    const offset = 56 + 44 + 40;
    let current = "overview";
    for (const item of copy.value.localnav) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= offset) current = item.id;
    }
    activeSection.value = current;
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
    <!-- 苹果产品页式固定分区导航：贴顶吸附、滚动高亮当前章节 -->
    <nav class="talc-localnav" :class="{ 'is-stuck': stuck }" aria-label="页面分区">
      <div class="talc-wrap talc-localnav__inner">
        <a class="talc-localnav__brand" href="#overview" aria-label="Talc">
          <BrandWordmark :height="18" />
        </a>
        <div class="talc-localnav__links">
          <a
            v-for="item in copy.localnav"
            :key="item.id"
            class="talc-localnav__link"
            :class="{ 'is-active': activeSection === item.id }"
            :href="`#${item.id}`"
          >
            {{ item.label }}
          </a>
        </div>
        <a class="talc-localnav__cta" :href="path('/download')">{{ copy.localnavDownload }}</a>
      </div>
    </nav>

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

      <div class="talc-wrap">
        <ul class="talc-metrics">
          <li
            v-for="(metric, index) in copy.metrics"
            :key="metric.label"
            data-reveal
            :style="{ '--reveal-delay': `${index * 60}ms` }"
          >
            <strong>{{ metric.value }}</strong>
            <span>{{ metric.label }}</span>
          </li>
        </ul>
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

    <!-- 对比：Talc 与其他编辑器 -->
    <section id="compare" class="talc-band talc-band--soft">
      <div class="talc-wrap">
        <div class="talc-section__head talc-section__head--center" data-reveal>
          <p class="talc-eyebrow">{{ copy.compareEyebrow }}</p>
          <h2>{{ copy.compareTitle }}</h2>
          <p>{{ copy.compareDesc }}</p>
        </div>

        <div class="talc-compare" data-reveal>
          <div class="talc-compare__scroll">
            <table class="talc-compare__table">
              <thead>
                <tr>
                  <th class="talc-compare__feat">{{ copy.compareColumns[0] }}</th>
                  <th
                    v-for="(col, ci) in copy.compareColumns.slice(1)"
                    :key="col"
                    :class="{ 'is-talc': ci === 0 }"
                  >
                    <span class="talc-compare__col">
                      {{ col }}
                      <em v-if="ci === 0" class="talc-compare__badge">{{
                        isEn ? "All-in-one" : "全能"
                      }}</em>
                    </span>
                    <small>{{ copy.compareSubColumns[ci + 1] }}</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in copy.compareRows" :key="row[0]">
                  <th scope="row">{{ row[0] }}</th>
                  <td
                    v-for="(cell, ci) in row.slice(1)"
                    :key="ci"
                    :class="{
                      'is-talc': ci === 0,
                      'is-yes': cell === '✓',
                      'is-part': cell === '◐',
                    }"
                  >
                    {{ cell }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="talc-compare__note">{{ copy.compareNote }}</p>
        </div>

        <h3 class="talc-vs__title" data-reveal>{{ copy.vsTitle }}</h3>
        <div class="talc-vs">
          <article
            v-for="(card, index) in copy.vsCards"
            :key="card.vs"
            class="talc-vs__card"
            data-reveal
            :style="{ '--reveal-delay': `${(index % 2) * 70}ms` }"
          >
            <div class="talc-vs__head">
              <span class="talc-vs__badge">VS</span>
              <span class="talc-vs__tag">{{ card.tag }}</span>
            </div>
            <h4>{{ card.vs }}</h4>
            <p>{{ card.desc }}</p>
          </article>
        </div>
      </div>
    </section>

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

    <!-- DECLAUDE 声明 -->
    <section id="declaude" class="talc-section talc-section--declaude">
      <div class="talc-wrap">
        <div class="talc-declaude" data-reveal>
          <div class="talc-declaude__head">
            <span class="talc-declaude__badge">{{ copy.declaude.badge }}</span>
            <h2>{{ copy.declaude.title }}</h2>
          </div>
          <p>{{ copy.declaude.desc }}</p>
          <a
            class="talc-declaude__link"
            :href="copy.declaude.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ copy.declaude.linkText }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.talc-home {
  width: 100%;
}
.talc-wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ── 苹果式固定分区导航 ── */
.talc-localnav {
  position: sticky;
  top: var(--vp-nav-height);
  z-index: 20;
  height: 44px;
  background: color-mix(in srgb, var(--vp-c-bg) 82%, transparent);
  backdrop-filter: blur(16px) saturate(1.2);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  border-bottom: 1px solid transparent;
  transition:
    border-color 0.24s var(--talc-ease),
    background 0.24s var(--talc-ease);
}
.talc-localnav.is-stuck {
  border-bottom-color: var(--vp-c-divider);
}
.talc-localnav__inner {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 44px;
}
.talc-localnav__brand {
  display: inline-flex;
  align-items: center;
  color: var(--vp-c-text-1);
  text-decoration: none !important;
  flex: none;
}
.talc-localnav__links {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.talc-localnav__links::-webkit-scrollbar {
  display: none;
}
.talc-localnav__link {
  flex: none;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none !important;
  transition:
    color 140ms var(--talc-ease),
    background 140ms var(--talc-ease);
}
.talc-localnav__link:hover {
  color: var(--vp-c-text-1);
}
.talc-localnav__link.is-active {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-elv);
}
.talc-localnav__cta {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--talc-accent-base);
  color: #fff !important;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none !important;
  transition:
    background 140ms var(--talc-ease),
    transform 90ms var(--talc-ease);
}
.talc-localnav__cta:hover {
  background: #6c8a74;
}
.talc-localnav__cta:active {
  transform: scale(0.96);
}

/* ── 首屏 ── */
.talc-hero {
  padding: 54px 0 0;
  scroll-margin-top: calc(var(--vp-nav-height) + 44px);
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
  height: 40px;
  padding: 0 20px;
  border-radius: 999px;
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
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
  background: transparent;
  color: var(--vp-c-text-1);
}
.talc-hero__btn--ghost:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.talc-hero__btn--text {
  color: var(--vp-c-brand-1);
  padding: 0 8px;
}
.talc-hero__btn--text:hover {
  text-decoration: underline !important;
  text-underline-offset: 4px;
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

/* ── 大数字指标带 ── */
.talc-metrics {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 40px 0 0;
  padding: 28px 0 34px;
  border-top: 1px solid var(--vp-c-divider);
}
.talc-metrics li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 20px;
  border-left: 1px solid var(--vp-c-divider);
}
.talc-metrics li:first-child {
  border-left: none;
  padding-left: 0;
}
.talc-metrics strong {
  font-size: clamp(34px, 3.8vw, 54px);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--vp-c-text-1);
}
.talc-metrics span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

/* ── 全宽交替色带 ── */
.talc-band {
  width: 100%;
  padding: 88px 0;
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  scroll-margin-top: calc(var(--vp-nav-height) + 44px);
}
.talc-band--soft {
  background: var(--vp-c-bg-soft);
}
.talc-band + .talc-band {
  border-top: none;
}

/* ── 通用区块 ── */
.talc-section {
  padding: 88px 0 8px;
  scroll-margin-top: calc(var(--vp-nav-height) + 44px);
}
.talc-section--live {
  padding-top: 76px;
}
.talc-section__head {
  max-width: 720px;
  margin-bottom: 34px;
}
.talc-section__head--center {
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}
.talc-eyebrow {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  letter-spacing: 0.14em;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  margin: 0 0 12px;
}
.talc-section__head h2 {
  margin: 0;
  font-size: clamp(28px, 3.4vw, 42px);
  letter-spacing: -0.028em;
  line-height: 1.16;
  font-weight: 700;
  color: var(--vp-c-text-1);
  border: none;
  padding: 0;
}
.talc-section__head p:not(.talc-eyebrow) {
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

/* ── 三模式卡片 ── */
.talc-mode-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.talc-mode-card {
  display: block;
  padding: 28px 26px 24px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  transition:
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease),
    background 180ms var(--talc-ease);
}
.talc-mode-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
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
  transform: translateX(4px);
}
.talc-mode-card h3 {
  margin: 18px 0 10px;
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.015em;
  border: none;
  padding: 0;
}
.talc-mode-card__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.talc-mode-card ul {
  margin: 18px 0 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  line-height: 2;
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
  padding: 26px 26px 22px;
  border-radius: 16px;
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

/* ── 对比矩阵与 VS 卡片 ── */
.talc-compare {
  margin-top: 8px;
}
.talc-compare__scroll {
  border: 1px solid var(--vp-c-border);
  border-radius: 16px;
  background: var(--vp-c-bg);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.talc-compare__table {
  width: 100%;
  min-width: 880px;
  border-collapse: collapse;
  font-size: 13px;
}
.talc-compare__table th,
.talc-compare__table td {
  padding: 13px 14px;
  text-align: center;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: middle;
}
.talc-compare__table tbody tr:last-child th,
.talc-compare__table tbody tr:last-child td {
  border-bottom: none;
}
.talc-compare__table thead th {
  padding: 16px 14px 14px;
  vertical-align: bottom;
  background: var(--vp-c-bg-soft);
}
.talc-compare__table thead th.is-talc {
  background: var(--vp-c-brand-soft);
}
.talc-compare__feat,
.talc-compare__table tbody th {
  text-align: left !important;
  font-weight: 500;
  color: var(--vp-c-text-1);
  position: sticky;
  left: 0;
  background: var(--vp-c-bg);
  border-right: 1px solid var(--vp-c-divider);
  min-width: 190px;
  white-space: nowrap;
}
.talc-compare__table thead .talc-compare__feat {
  background: var(--vp-c-bg-soft);
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.talc-compare__col {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 650;
  font-size: 13.5px;
  color: var(--vp-c-text-1);
}
.talc-compare__table thead th.is-talc .talc-compare__col {
  color: var(--vp-c-brand-1);
}
.talc-compare__badge {
  font-style: normal;
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}
.talc-compare__table thead small {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
  white-space: nowrap;
}
.talc-compare__table td {
  font-size: 14px;
  color: var(--vp-c-text-3);
}
.talc-compare__table td.is-talc {
  background: color-mix(in srgb, var(--vp-c-brand-soft) 55%, transparent);
  font-weight: 700;
}
.talc-compare__table td.is-yes {
  color: var(--vp-c-brand-1);
}
.talc-compare__table td.is-part {
  color: var(--vp-c-text-2);
}
.talc-compare__note {
  margin: 12px 4px 0;
  font-size: 12px;
  line-height: 1.7;
  color: var(--vp-c-text-3);
}
.talc-vs__title {
  margin: 48px 0 18px;
  text-align: center;
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.01em;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}
.talc-vs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.talc-vs__card {
  padding: 22px 24px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  transition:
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 180ms var(--talc-ease);
}
.talc-vs__card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
}
.talc-vs__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.talc-vs__badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border-strong, var(--vp-c-border));
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--vp-c-text-2);
}
.talc-vs__tag {
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.talc-vs__card h4 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 650;
  color: var(--vp-c-text-1);
}
.talc-vs__card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

/* ── 底部 CTA ── */
.talc-section--cta {
  padding-top: 72px;
}
.talc-cta-band {
  padding: 34px 38px;
  border-radius: 16px;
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

/* ── DECLAUDE 声明 ── */
.talc-section--declaude {
  padding: 28px 0 64px;
}
.talc-declaude {
  padding: 28px 32px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-border-strong, var(--vp-c-border));
  background: var(--vp-c-bg-soft);
  border-left: 3px solid var(--vp-c-brand-1);
}
.talc-declaude__head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.talc-declaude__badge {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border-strong, var(--vp-c-border));
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--vp-c-text-1);
}
.talc-declaude h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 650;
  letter-spacing: -0.01em;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}
.talc-declaude p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
}
.talc-declaude__link {
  display: inline-block;
  margin-top: 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none !important;
}
.talc-declaude__link:hover {
  text-decoration: underline !important;
  text-underline-offset: 3px;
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
  .talc-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 24px;
  }
  .talc-metrics li:nth-child(3) {
    border-left: none;
    padding-left: 0;
  }
  .talc-mode-grid,
  .talc-bento,
  .talc-vs {
    grid-template-columns: 1fr;
  }
  .talc-band,
  .talc-section {
    padding-top: 64px;
    padding-bottom: 12px;
  }
  .talc-band {
    padding-bottom: 64px;
  }
  .talc-localnav__cta {
    display: none;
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
  [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .talc-mode-card,
  .talc-bento__card,
  .talc-vs__card,
  .talc-localnav,
  .talc-localnav__link,
  .talc-localnav__cta {
    transition: none;
  }
}
</style>
