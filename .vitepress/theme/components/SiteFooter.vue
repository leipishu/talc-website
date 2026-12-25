<script setup lang="ts">
import { computed } from "vue";
import BrandMark from "./BrandMark.vue";
import BrandWordmark from "./BrandWordmark.vue";
import { useLocale } from "../useLocale";

const { isEn, path } = useLocale();
const DECLAUDE_URL = "https://github.com/leipishu/Talc/blob/main/DECLAUDE.md";

const COPY = {
  zh: {
    slogan: "一个全能的Markdown编辑器",
    meta: "MIT OR Apache-2.0 · © 2026 Talc Contributors",
    links: [
      { label: "快速上手", link: "/guide/" },
      { label: "三种模式", link: "/modes/blog" },
      { label: "在线演示", link: "/demo" },
      { label: "下载", link: "/download" },
      { label: "更新日志", link: "/changelog" },
    ],
    declaudeTitle: "DECLAUDE 强制政策",
    declaudeDesc:
      "Talc 实行 DECLAUDE 强制政策：严禁使用 Claude、Claude Code 及任何 Anthropic 及其子公司的 AI 模型、产品与 Agent 参与本项目的任何贡献。",
    declaudeLink: "阅读完整政策 DECLAUDE.md ↗",
  },
  en: {
    slogan: "An all-in-one Markdown editor",
    meta: "MIT OR Apache-2.0 · © 2026 Talc Contributors",
    links: [
      { label: "Quick start", link: "/guide/" },
      { label: "Modes", link: "/modes/blog" },
      { label: "Live demo", link: "/demo" },
      { label: "Download", link: "/download" },
      { label: "Changelog", link: "/changelog" },
    ],
    declaudeTitle: "DECLAUDE Policy",
    declaudeDesc:
      "Talc enforces the DECLAUDE policy: Claude, Claude Code and any Anthropic models, products or agents are strictly prohibited from contributing to this project in any way.",
    declaudeLink: "Read the full policy (DECLAUDE.md) ↗",
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));
</script>

<template>
  <footer class="talc-footer">
    <div class="talc-footer__inner">
      <div class="talc-footer__top">
        <div class="talc-footer__brand">
          <div class="talc-footer__lockup">
            <BrandMark :size="22" />
            <BrandWordmark :height="20" />
          </div>
          <p class="talc-footer__slogan">{{ copy.slogan }}</p>
          <p class="talc-footer__meta">{{ copy.meta }}</p>
        </div>
        <nav class="talc-footer__links" aria-label="Footer">
          <a v-for="item in copy.links" :key="item.link" :href="path(item.link)">{{
            item.label
          }}</a>
          <a href="https://github.com/leipishu/Talc" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>

      <div class="talc-footer__declaude">
        <div class="talc-footer__declaude-head">
          <span class="talc-footer__badge">DECLAUDE</span>
          <strong>{{ copy.declaudeTitle }}</strong>
        </div>
        <p>{{ copy.declaudeDesc }}</p>
        <a :href="DECLAUDE_URL" target="_blank" rel="noopener noreferrer">{{
          copy.declaudeLink
        }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.talc-footer {
  width: 100%;
  margin-top: 56px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.talc-footer__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 36px 24px 40px;
}
.talc-footer__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding-bottom: 24px;
}
.talc-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.talc-footer__lockup {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--vp-c-text-1);
}
.talc-footer__slogan {
  margin: 4px 0 0;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.talc-footer__meta {
  margin: 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.talc-footer__links {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  padding-top: 4px;
}
.talc-footer__links a {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  text-decoration: none !important;
  transition: color 140ms var(--talc-ease);
}
.talc-footer__links a:hover {
  color: var(--vp-c-text-1);
}
.talc-footer__declaude {
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
}
.talc-footer__declaude-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.talc-footer__badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-border-strong, var(--vp-c-border));
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--vp-c-text-1);
}
.talc-footer__declaude strong {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.talc-footer__declaude p {
  margin: 0;
  max-width: 880px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.talc-footer__declaude > a {
  display: inline-block;
  margin-top: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none !important;
}
.talc-footer__declaude > a:hover {
  text-decoration: underline !important;
  text-underline-offset: 3px;
}
@media (max-width: 720px) {
  .talc-footer__inner {
    padding: 28px 20px 32px;
  }
  .talc-footer__links {
    gap: 14px;
  }
}
</style>
