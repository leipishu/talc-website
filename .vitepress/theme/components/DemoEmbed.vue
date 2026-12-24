<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import BrandMark from "./BrandMark.vue";
import BrandWordmark from "./BrandWordmark.vue";
import { useLocale } from "../useLocale";

type DemoMode = "blog" | "notes" | "simple";
type ThemeMode = "light" | "dark";

const props = withDefaults(
  defineProps<{
    initialMode?: DemoMode;
    height?: string;
    controls?: boolean;
    fullPageLink?: string;
    heading?: string;
    description?: string;
  }>(),
  {
    initialMode: "blog",
    height: "min(78vh, 780px)",
    controls: true,
    fullPageLink: "/demo",
  },
);

const { isEn, path } = useLocale();

const COPY = {
  zh: {
    eyebrow: "LIVE DEMO",
    heading: "在浏览器里打开 Talc",
    description:
      "这是一个真实的 Talc 工作台实例，内置博客、笔记与单文件示例内容。无需安装，所有改动只留在当前页面的内存里。",
    fullDemo: "完整演示页",
    openNew: "新窗口打开 ↗",
    download: "下载桌面版",
    lightToggle: "切换为浅色外观",
    darkToggle: "切换为深色外观",
    reset: "重置演示",
    running: "实例运行中",
    starting: "正在启动实例",
    loading: (label: string) => `正在加载 Talc ${label}示例工作台`,
    footnote:
      "示例运行在内存虚拟文件系统中，不会读取或修改你电脑上的文件。刷新页面即可恢复干净的初始数据。",
    learnMore: "了解在线演示的边界",
    faqHash: "#在线演示与桌面版有什么区别",
    modes: [
      { id: "blog" as DemoMode, label: "博客", hint: "Git · 站点" },
      { id: "notes" as DemoMode, label: "笔记", hint: "双链 · 图谱" },
      { id: "simple" as DemoMode, label: "简单", hint: "单文件写作" },
    ],
  },
  en: {
    eyebrow: "LIVE DEMO",
    heading: "Open Talc in your browser",
    description:
      "This is a real Talc workspace instance preloaded with a blog, a notes vault and a single-file sample. No installation required — every change stays in this page's memory.",
    fullDemo: "Full demo page",
    openNew: "Open in new window ↗",
    download: "Download desktop app",
    lightToggle: "Switch to light appearance",
    darkToggle: "Switch to dark appearance",
    reset: "Reset demo",
    running: "Instance running",
    starting: "Starting instance",
    loading: (label: string) => `Loading Talc ${label} demo workspace`,
    footnote:
      "The demo runs on an in-memory file system and never reads or modifies files on your computer. Refresh the page to restore the initial state.",
    learnMore: "Learn about the demo boundary",
    faqHash: "#what-is-the-difference-between-the-live-demo-and-the-desktop-app",
    modes: [
      { id: "blog" as DemoMode, label: "Blog", hint: "Git · Site" },
      { id: "notes" as DemoMode, label: "Notes", hint: "Links · Graph" },
      { id: "simple" as DemoMode, label: "Simple", hint: "Single file" },
    ],
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));
const modeItems = computed(() => copy.value.modes);
const headingText = computed(() => props.heading ?? copy.value.heading);
const descriptionText = computed(() => props.description ?? copy.value.description);

const currentMode = ref<DemoMode>(props.initialMode);
const themeMode = ref<ThemeMode>("dark");
const ready = ref(false);
const iframeRef = ref<HTMLIFrameElement | null>(null);

// 与应用构建时 `--base` 对应的内嵌目录保持一致（默认 /demo-app/）。
const appBase = computed(() => {
  const siteBase = withBase("/").replace(/\/+$/, "");
  return `${siteBase}/demo-app/`;
});

const iframeSrc = ref("");
const langParam = computed(() => (isEn.value ? "en-US" : "zh-CN"));
const newWindowHref = computed(
  () =>
    `${appBase.value}?demo=${currentMode.value}&theme=${themeMode.value}&lang=${langParam.value}`,
);

let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
let themeObserver: MutationObserver | null = null;

function buildSrc(mode: DemoMode, theme: ThemeMode): string {
  return `${appBase.value}?demo=${mode}&theme=${theme}&lang=${langParam.value}`;
}

function syncPostMessage(payload: Record<string, unknown>): void {
  const frame = iframeRef.value;
  if (!frame?.contentWindow) return;
  frame.contentWindow.postMessage(payload, window.location.origin);
}

function switchMode(next: DemoMode): void {
  if (next === currentMode.value && ready.value) return;
  currentMode.value = next;
  if (ready.value) {
    // 应用侧 openDemoWorkspace 原地切换，不清空 iframe，保留流畅感。
    syncPostMessage({ type: "talc-demo-mode", mode: next });
  } else if (iframeSrc.value) {
    iframeSrc.value = buildSrc(next, themeMode.value);
  }
}

function applyTheme(next: ThemeMode, broadcast = true): void {
  themeMode.value = next;
  if (broadcast && ready.value) {
    syncPostMessage({ type: "talc-demo-theme", theme: next });
  } else if (!ready.value && iframeSrc.value) {
    iframeSrc.value = buildSrc(currentMode.value, next);
  }
}

function toggleTheme(): void {
  applyTheme(themeMode.value === "dark" ? "light" : "dark");
}

function reloadDemo(): void {
  ready.value = false;
  scheduleFallback();
  iframeSrc.value = buildSrc(currentMode.value, themeMode.value);
  try {
    iframeRef.value?.contentWindow?.location.reload();
  } catch {
    // 跨源兜底（正常情况同源不会走到这里）：src 变化已由浏览器自动重载
  }
}

function scheduleFallback(): void {
  if (fallbackTimer) clearTimeout(fallbackTimer);
  // 正常启动约 1~2 秒；极端情况下若 ready 消息丢失，10 秒后自动揭开幕布避免白等。
  fallbackTimer = setTimeout(() => {
    ready.value = true;
  }, 10000);
}

function onMessage(event: MessageEvent): void {
  if (event.origin !== window.location.origin) return;
  const data = event.data as { type?: unknown } | null;
  if (data && data.type === "talc-demo-ready") {
    ready.value = true;
  }
}

onMounted(() => {
  themeMode.value = document.documentElement.classList.contains("dark") ? "dark" : "light";
  iframeSrc.value = buildSrc(currentMode.value, themeMode.value);
  window.addEventListener("message", onMessage);
  scheduleFallback();

  // 官网右上角的深浅色切换会改变 iframe 的初始/当前主题，让内嵌应用与页面外观保持一致。
  themeObserver = new MutationObserver(() => {
    const next: ThemeMode = document.documentElement.classList.contains("dark") ? "dark" : "light";
    if (next !== themeMode.value) applyTheme(next);
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
});

onBeforeUnmount(() => {
  window.removeEventListener("message", onMessage);
  themeObserver?.disconnect();
  if (fallbackTimer) clearTimeout(fallbackTimer);
});
</script>

<template>
  <section class="talc-demo-embed">
    <div class="talc-demo-embed__header">
      <div class="talc-demo-embed__heading">
        <p class="talc-demo-embed__eyebrow">{{ copy.eyebrow }}</p>
        <h2 class="talc-demo-embed__title">{{ headingText }}</h2>
        <p class="talc-demo-embed__desc">{{ descriptionText }}</p>
      </div>
      <div class="talc-demo-embed__actions">
        <a
          v-if="fullPageLink && fullPageLink !== '/demo'"
          class="talc-btn talc-btn--ghost"
          :href="path(fullPageLink)"
        >
          {{ copy.fullDemo }}
        </a>
        <a
          class="talc-btn talc-btn--ghost"
          :href="newWindowHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ copy.openNew }}
        </a>
        <a class="talc-btn talc-btn--primary" :href="path('/download')">{{ copy.download }}</a>
      </div>
    </div>

    <div v-if="controls" class="talc-demo-embed__toolbar">
      <div
        class="talc-seg"
        role="tablist"
        :aria-label="isEn ? 'Choose demo workspace mode' : '选择示例工作区模式'"
      >
        <button
          v-for="item in modeItems"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="currentMode === item.id"
          class="talc-seg__item"
          :class="{ 'is-active': currentMode === item.id }"
          @click="switchMode(item.id)"
        >
          <span>{{ item.label }}</span>
          <small>{{ item.hint }}</small>
        </button>
      </div>
      <div class="talc-demo-embed__toolbar-right">
        <button type="button" class="talc-chip" @click="toggleTheme">
          {{ themeMode === "dark" ? copy.lightToggle : copy.darkToggle }}
        </button>
        <button type="button" class="talc-chip" @click="reloadDemo">{{ copy.reset }}</button>
        <span class="talc-demo-embed__status" :class="{ 'is-ready': ready }">
          <i aria-hidden="true" />
          {{ ready ? copy.running : copy.starting }}
        </span>
      </div>
    </div>

    <div class="talc-demo-embed__frame-wrap" :style="{ height }">
      <iframe
        ref="iframeRef"
        class="talc-demo-embed__iframe"
        :src="iframeSrc || undefined"
        :title="`Talc · ${currentMode}`"
        loading="eager"
        allow="clipboard-read; clipboard-write"
      />
      <Transition name="talc-demo-fade">
        <div v-if="!ready" class="talc-demo-embed__boot">
          <BrandMark :size="84" class="talc-demo-embed__boot-mark" />
          <BrandWordmark :height="40" class="talc-demo-embed__boot-wordmark" />
          <div class="talc-demo-embed__boot-bar"><span /></div>
          <p class="talc-demo-embed__boot-hint">
            {{ copy.loading(modeItems.find((m) => m.id === currentMode)?.label ?? "") }}
          </p>
        </div>
      </Transition>
    </div>

    <p class="talc-demo-embed__footnote">
      {{ copy.footnote }}
      <a :href="`${path('/guide/faq')}${copy.faqHash}`">{{ copy.learnMore }}</a>
    </p>
  </section>
</template>

<style scoped>
.talc-demo-embed {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 24px 0 8px;
}
.talc-demo-embed__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.talc-demo-embed__eyebrow {
  margin: 0 0 10px;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
}
.talc-demo-embed__title {
  margin: 0;
  border: none;
  padding: 0;
  font-size: clamp(26px, 3.4vw, 40px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.16;
  color: var(--vp-c-text-1);
}
.talc-demo-embed__desc {
  margin: 12px 0 0;
  max-width: 620px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}
.talc-demo-embed__actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.talc-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none !important;
  border: 1px solid transparent;
  transition:
    background 140ms var(--talc-ease),
    border-color 140ms var(--talc-ease),
    transform 90ms var(--talc-ease);
}
.talc-btn:active {
  transform: scale(0.97);
}
.talc-btn--ghost {
  background: var(--vp-c-bg-soft);
  border-color: var(--vp-c-border);
  color: var(--vp-c-text-1);
}
.talc-btn--ghost:hover {
  background: var(--vp-c-bg-elv);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
}
.talc-btn--primary {
  background: var(--talc-accent-base);
  color: #ffffff;
}
.talc-btn--primary:hover {
  background: #6c8a74;
  color: #ffffff;
}
.talc-demo-embed__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 8px 10px;
  margin-bottom: 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}
.talc-seg {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}
.talc-seg__item {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  display: flex;
  align-items: baseline;
  gap: 6px;
  height: 28px;
  padding: 0 11px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 120ms var(--talc-ease),
    color 120ms var(--talc-ease);
}
.talc-seg__item small {
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}
.talc-seg__item:hover {
  color: var(--vp-c-text-1);
}
.talc-seg__item.is-active {
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
}
.talc-seg__item.is-active small {
  color: var(--vp-c-brand-1);
}
.talc-demo-embed__toolbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.talc-chip {
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  transition:
    color 120ms var(--talc-ease),
    border-color 120ms var(--talc-ease),
    transform 90ms var(--talc-ease);
}
.talc-chip:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
}
.talc-chip:active {
  transform: scale(0.97);
}
.talc-demo-embed__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  padding: 0 6px;
}
.talc-demo-embed__status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d9a15a;
}
.talc-demo-embed__status.is-ready {
  color: var(--vp-c-text-2);
}
.talc-demo-embed__status.is-ready i {
  background: #6fa17c;
}
.talc-demo-embed__frame-wrap {
  position: relative;
  min-height: 520px;
  border-radius: 14px;
  overflow: hidden;
  background: #1b1b1d;
  border: 1px solid rgba(148, 170, 152, 0.22);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.32),
    0 24px 60px rgba(0, 0, 0, 0.34),
    0 2px 8px rgba(0, 0, 0, 0.22);
}
.talc-demo-embed__iframe {
  width: 100%;
  height: 100%;
  display: block;
  border: 0;
  background: #1b1b1d;
}
.talc-demo-embed__boot {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #1f2124 0%, #1b1b1d 100%);
  color: #f5f5f7;
  z-index: 2;
}
.talc-demo-embed__boot-mark {
  filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
}
.talc-demo-embed__boot-wordmark {
  margin-top: 18px;
  color: #f5f5f7;
}
.talc-demo-embed__boot-bar {
  width: 220px;
  height: 2px;
  margin-top: 22px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
}
.talc-demo-embed__boot-bar span {
  display: block;
  width: 38%;
  height: 100%;
  border-radius: 99px;
  background: #93b29a;
  animation: talcBootSlide 1.25s cubic-bezier(0.32, 0.72, 0, 1) infinite;
}
.talc-demo-embed__boot-hint {
  margin: 12px 0 0;
  font-size: 12.5px;
  color: #a1a1a6;
}
.talc-demo-embed__footnote {
  margin: 10px 4px 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
  line-height: 1.7;
}
.talc-demo-embed__footnote a {
  color: var(--vp-c-text-2);
  margin-left: 6px;
}
.talc-demo-fade-enter-active,
.talc-demo-fade-leave-active {
  transition: opacity 0.36s var(--talc-ease);
}
.talc-demo-fade-enter-from,
.talc-demo-fade-leave-to {
  opacity: 0;
}
@keyframes talcBootSlide {
  0% {
    transform: translateX(-110%);
  }
  100% {
    transform: translateX(280%);
  }
}
@media (max-width: 720px) {
  .talc-demo-embed__frame-wrap {
    min-height: 560px;
  }
  .talc-seg__item small {
    display: none;
  }
}
</style>
