<script setup lang="ts">
import { computed, ref } from "vue";
import BrandMark from "./BrandMark.vue";
import EditorIcon from "./EditorIcon.vue";
import { useLocale } from "../useLocale";

const { isEn } = useLocale();

interface Opponent {
  id: string;
  name: string;
  tag: string;
  icons: string[];
  desc: string;
  values: string[];
}

const COPY = {
  zh: {
    eyebrow: "COMPARE",
    title: "Talc 与其他编辑器",
    desc: "同样面对 Markdown 文件，Talc 把写作、仓库与发布放进同一个窗口。",
    talcTag: "全能",
    talcDesc: "一个全能的Markdown编辑器",
    talcPoints: ["三种模式 · 三种视图", "博客 · 笔记 · 单文件", "开源 MIT OR Apache-2.0"],
    pickTitle: "选择要对比的编辑器",
    rows: [
      "直接编辑本地 .md 文件",
      "博客仓库与静态站点管理",
      "内置 Git 变更与提交图",
      "双链、反链与关系图谱",
      "属性表单与表格编辑",
      "导出 PDF / Word / HTML",
      "完全离线、无需账号",
      "开源可审查",
    ],
    note: "✓ 内置支持　◐ 部分支持或需插件　— 非默认能力。对比基于各类工具公开定位与默认能力，仅供参考。",
    opponents: [
      {
        id: "writing",
        name: "Typora / iA Writer",
        tag: "写作编辑器",
        icons: ["typora", "iawriter"],
        desc: "排版舒服，适合单篇写作；但不管仓库里的 Git、front-matter 与发布。Talc 在真实仓库里写，旁边就是变更、站点与发布检查。",
        values: ["✓", "—", "—", "—", "◐", "◐", "✓", "—"],
      },
      {
        id: "knowledge",
        name: "Obsidian / Logseq",
        tag: "知识库",
        icons: ["obsidian", "logseq"],
        desc: "双链、图谱与插件生态强；但博客发布与站点配置偏弱。Talc 打开普通 Markdown 文件夹，也能直接管理博客站点。",
        values: ["✓", "◐", "—", "✓", "◐", "◐", "✓", "◐"],
      },
      {
        id: "code",
        name: "VS Code + 插件",
        tag: "代码编辑器",
        icons: ["vscode"],
        desc: "自由、可扩展；但预览、属性、Git、发布要自己配齐插件。Talc 把这些做成内置能力，开箱即用。",
        values: ["✓", "—", "◐", "◐", "◐", "◐", "✓", "✓"],
      },
      {
        id: "online",
        name: "Notion / 语雀",
        tag: "在线文档",
        icons: ["notion", "yuque"],
        desc: "协作与托管方便；但数据在云端、格式受平台限制。Talc 只编辑本地纯文本，没有数据库与专有语法。",
        values: ["—", "—", "—", "◐", "—", "◐", "—", "—"],
      },
    ] as Opponent[],
  },
  en: {
    eyebrow: "COMPARE",
    title: "Talc vs. other editors",
    desc: "For the same Markdown files, Talc puts writing, repository work and publishing in one window.",
    talcTag: "All-in-one",
    talcDesc: "An all-in-one Markdown editor",
    talcPoints: ["3 modes · 3 views", "Blog · Notes · Simple", "MIT OR Apache-2.0"],
    pickTitle: "Choose an editor to compare",
    rows: [
      "Direct local .md editing",
      "Blog repo & static site management",
      "Built-in Git changes & commit graph",
      "Wikilinks, backlinks & graph",
      "Front-matter forms & table editing",
      "Export PDF / Word / HTML",
      "Fully offline, no account",
      "Open source & auditable",
    ],
    note: "✓ Built in　◐ Partial or via plugins　— Not a default capability. Based on each tool's public positioning and default capabilities; for reference only.",
    opponents: [
      {
        id: "writing",
        name: "Typora / iA Writer",
        tag: "Writing editors",
        icons: ["typora", "iawriter"],
        desc: "Comfortable typesetting for single documents, but no Git, front-matter or publishing workflow for repositories. Talc writes inside the real repo, with changes, site console and preflight checks beside you.",
        values: ["✓", "—", "—", "—", "◐", "◐", "✓", "—"],
      },
      {
        id: "knowledge",
        name: "Obsidian / Logseq",
        tag: "Knowledge bases",
        icons: ["obsidian", "logseq"],
        desc: "Strong wikilinks, graph and plugin ecosystems, but blog publishing and site configuration are weak. Talc opens any plain Markdown folder and also manages a blog site directly.",
        values: ["✓", "◐", "—", "✓", "◐", "◐", "✓", "◐"],
      },
      {
        id: "code",
        name: "VS Code + plugins",
        tag: "Code editors",
        icons: ["vscode"],
        desc: "Free and extensible, but preview, front-matter, Git and publishing each need their own plugins. Talc makes them built-in capabilities.",
        values: ["✓", "—", "◐", "◐", "◐", "◐", "✓", "✓"],
      },
      {
        id: "online",
        name: "Notion / Yuque",
        tag: "Online docs",
        icons: ["notion", "yuque"],
        desc: "Great for collaboration and hosting, but data lives in the cloud and formats are platform-bound. Talc edits local plain text only — no database, no proprietary syntax.",
        values: ["—", "—", "—", "◐", "—", "◐", "—", "—"],
      },
    ] as Opponent[],
  },
};

const copy = computed(() => (isEn.value ? COPY.en : COPY.zh));
const selectedId = ref("writing");
const selected = computed(
  () =>
    copy.value.opponents.find((item) => item.id === selectedId.value) ?? copy.value.opponents[0]!,
);

function cellClass(value: string): string {
  if (value === "✓") return "is-yes";
  if (value === "◐") return "is-part";
  return "is-no";
}
</script>

<template>
  <section id="compare" class="talc-band talc-band--soft">
    <div class="talc-wrap">
      <div class="talc-section__head talc-section__head--center" data-reveal>
        <p class="talc-eyebrow">{{ copy.eyebrow }}</p>
        <h2>{{ copy.title }}</h2>
        <p>{{ copy.desc }}</p>
      </div>

      <div class="cmp" data-reveal>
        <!-- 上：左 Talc 固定，右选择对手 -->
        <div class="cmp__stage">
          <div class="cmp__side cmp__side--talc">
            <div class="cmp__talc-head">
              <span class="cmp__tile cmp__tile--talc"><BrandMark :size="30" /></span>
              <div class="cmp__talc-name">
                <strong>Talc</strong>
                <span class="cmp__badge">{{ copy.talcTag }}</span>
              </div>
            </div>
            <p class="cmp__talc-desc">{{ copy.talcDesc }}</p>
            <ul class="cmp__talc-points">
              <li v-for="point in copy.talcPoints" :key="point">{{ point }}</li>
            </ul>
          </div>

          <div class="cmp__vs" aria-hidden="true">VS</div>

          <div class="cmp__side cmp__side--pick">
            <p class="cmp__pick-title">{{ copy.pickTitle }}</p>
            <div class="cmp__options" role="tablist" :aria-label="copy.pickTitle">
              <button
                v-for="option in copy.opponents"
                :key="option.id"
                type="button"
                role="tab"
                class="cmp__option"
                :class="{ 'is-active': selectedId === option.id }"
                :aria-selected="selectedId === option.id"
                @click="selectedId = option.id"
              >
                <span class="cmp__option-icons">
                  <EditorIcon v-for="icon in option.icons" :key="icon" :kind="icon" :size="22" />
                </span>
                <span class="cmp__option-text">
                  <strong>{{ option.name }}</strong>
                  <small>{{ option.tag }}</small>
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- 下：所选对手的逐项对比 -->
        <div :key="selected.id" class="cmp__result">
          <div class="cmp__result-head">
            <span class="cmp__result-side">
              <span class="cmp__tile cmp__tile--talc cmp__tile--sm"><BrandMark :size="20" /></span>
              <strong>Talc</strong>
            </span>
            <span class="cmp__result-vs">VS</span>
            <span class="cmp__result-side cmp__result-side--other">
              <span class="cmp__result-icons">
                <EditorIcon v-for="icon in selected.icons" :key="icon" :kind="icon" :size="20" />
              </span>
              <strong>{{ selected.name }}</strong>
              <small>{{ selected.tag }}</small>
            </span>
          </div>

          <div class="cmp__rows">
            <div
              v-for="(row, index) in copy.rows"
              :key="row"
              class="cmp__row"
              :style="{ '--i': index }"
            >
              <span class="cmp__row-label">{{ row }}</span>
              <span class="cmp__row-cell is-talc is-yes">✓</span>
              <span class="cmp__row-cell" :class="cellClass(selected.values[index] ?? '—')">
                {{ selected.values[index] ?? "—" }}
              </span>
            </div>
          </div>

          <p class="cmp__summary">{{ selected.desc }}</p>
        </div>

        <p class="cmp__note">{{ copy.note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cmp {
  max-width: 1040px;
  margin: 0 auto;
}
.cmp__stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1.15fr);
  align-items: stretch;
  gap: 14px;
}
.cmp__side {
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg);
  padding: 20px 22px;
}
.cmp__side--talc {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, var(--vp-c-border));
  background: color-mix(in srgb, var(--vp-c-brand-soft) 45%, var(--vp-c-bg));
}
.cmp__talc-head {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cmp__tile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 9px;
}
.cmp__tile--talc {
  width: 46px;
  height: 46px;
  background: linear-gradient(180deg, #1f2226 0%, #0a0b0d 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.cmp__tile--sm {
  width: 30px;
  height: 30px;
  border-radius: 7px;
}
.cmp__talc-name {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.cmp__talc-name strong {
  font-size: 19px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.cmp__badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 5px;
  background: var(--talc-accent-base);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}
.cmp__talc-desc {
  margin: 14px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.cmp__talc-points {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cmp__talc-points li {
  position: relative;
  padding-left: 16px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.cmp__talc-points li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}
.cmp__vs {
  display: grid;
  place-items: center;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
}
.cmp__pick-title {
  margin: 0 0 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-3);
}
.cmp__options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.cmp__option {
  appearance: none;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  text-align: left;
  cursor: pointer;
  color: var(--vp-c-text-1);
  transition:
    border-color 140ms var(--talc-ease),
    background 140ms var(--talc-ease),
    transform 90ms var(--talc-ease);
}
.cmp__option:hover {
  border-color: var(--vp-c-border-strong, var(--vp-c-border));
}
.cmp__option:active {
  transform: scale(0.98);
}
.cmp__option.is-active {
  border-color: var(--vp-c-brand-1);
  background: color-mix(in srgb, var(--vp-c-brand-soft) 60%, var(--vp-c-bg));
}
.cmp__option-icons {
  display: inline-flex;
  gap: 4px;
  flex: none;
}
.cmp__option-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.cmp__option-text strong {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cmp__option-text small {
  font-size: 11px;
  color: var(--vp-c-text-3);
}

/* 下方对比结果 */
.cmp__result {
  margin-top: 14px;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg);
  overflow: hidden;
  animation: cmpResultIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.cmp__result-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1.15fr);
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}
.cmp__result-side {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.cmp__result-side strong {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cmp__result-side small {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
  flex: none;
}
.cmp__result-side--other {
  justify-content: flex-end;
}
.cmp__result-icons {
  display: inline-flex;
  gap: 4px;
  flex: none;
}
.cmp__result-vs {
  text-align: center;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 11px;
  font-weight: 700;
  color: var(--vp-c-text-3);
}
.cmp__rows {
  padding: 4px 0;
}
.cmp__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px 110px;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  animation: cmpRowIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i, 0) * 26ms);
}
.cmp__row:last-child {
  border-bottom: none;
}
.cmp__row-label {
  font-size: 13px;
  color: var(--vp-c-text-1);
}
.cmp__row-cell {
  text-align: center;
  font-size: 14px;
  color: var(--vp-c-text-3);
}
.cmp__row-cell.is-talc {
  background: color-mix(in srgb, var(--vp-c-brand-soft) 45%, transparent);
  border-radius: 6px;
  padding: 2px 0;
}
.cmp__row-cell.is-yes {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
.cmp__row-cell.is-part {
  color: var(--vp-c-text-2);
}
.cmp__summary {
  margin: 0;
  padding: 14px 16px 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 13px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}
.cmp__note {
  margin: 12px 2px 0;
  text-align: center;
  font-size: 12px;
  line-height: 1.7;
  color: var(--vp-c-text-3);
}

@keyframes cmpResultIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes cmpRowIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 900px) {
  .cmp__stage {
    grid-template-columns: 1fr;
  }
  .cmp__vs {
    padding: 2px 0;
  }
  .cmp__result-head {
    grid-template-columns: 1fr auto 1fr;
  }
  .cmp__row {
    grid-template-columns: minmax(0, 1fr) 56px 96px;
    padding: 9px 12px;
  }
  .cmp__result-side small {
    display: none;
  }
}
@media (max-width: 520px) {
  .cmp__options {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cmp__result,
  .cmp__row {
    animation: none !important;
  }
  .cmp__option {
    transition: none;
  }
}
</style>
