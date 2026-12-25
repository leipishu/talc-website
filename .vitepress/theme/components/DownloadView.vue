<script setup lang="ts">
import { computed, ref } from "vue";
import {
  RELEASES_PAGE_URL,
  filterReleasesByChannel,
  formatFileSize,
  formatReleaseDate,
  type ReleaseEntry,
} from "../releaseModel";
import { useLocale } from "../useLocale";
import { useReleases } from "../useReleases";
import BrandMark from "./BrandMark.vue";
import AlphaDownloadConfirm from "./AlphaDownloadConfirm.vue";

const { isEn, path } = useLocale();
const { releases } = useReleases();

const STORAGE_KEY = "talc-download-channels";

const includeAlpha = ref(false);
const includeBeta = ref(false);

if (typeof localStorage !== "undefined") {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") as {
      alpha?: boolean;
      beta?: boolean;
    } | null;
    if (saved && typeof saved === "object") {
      includeAlpha.value = Boolean(saved.alpha);
      includeBeta.value = Boolean(saved.beta);
    }
  } catch {
    // 忽略存储读取异常，沿用默认正式版设置
  }
}

function persistFilter(): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ alpha: includeAlpha.value, beta: includeBeta.value }),
    );
  } catch {
    // 隐私模式下忽略写入失败
  }
}

const filtered = computed(() =>
  filterReleasesByChannel(releases.value, {
    includeAlpha: includeAlpha.value,
    includeBeta: includeBeta.value,
  }),
);
const latest = computed(() => filtered.value[0] ?? null);

const latestBeta = computed(
  () => releases.value.filter((r) => r.channel === "beta")[0] ?? null,
);
const latestStable = computed(
  () => releases.value.filter((r) => r.channel === "release")[0] ?? null,
);

const channelLabel = computed(() => {
  const item = latest.value;
  if (!item) return "";
  if (item.channel === "alpha") return isEn.value ? "Alpha" : "Alpha";
  if (item.channel === "beta") return "Beta";
  return isEn.value ? "Stable" : "正式版";
});

const modalOpen = ref(false);
const pendingItem = ref<ReleaseEntry | null>(null);
const pendingUrl = ref("");
const copied = ref(false);

function onDownloadClick(event: MouseEvent, item: ReleaseEntry | null, url: string | null): void {
  if (!item || !url) {
    event.preventDefault();
    return;
  }
  if (item.channel === "alpha") {
    // Alpha 下载必须先经过风险确认弹窗，拦截默认直跳行为。
    event.preventDefault();
    pendingItem.value = item;
    pendingUrl.value = url;
    modalOpen.value = true;
  }
}

function confirmAlphaDownload(): void {
  const url = pendingUrl.value;
  modalOpen.value = false;
  if (url) window.location.href = url;
}

function switchToChannel(channel: "beta" | "stable"): void {
  modalOpen.value = false;
  const target = channel === "beta" ? latestBeta.value : latestStable.value;
  if (!target) return;
  if (channel === "beta") includeBeta.value = true;
  if (channel === "stable") {
    includeAlpha.value = false;
    includeBeta.value = false;
  }
  persistFilter();
  if (target.winHtml) window.location.href = target.winHtml;
}

async function copyLink(url: string | null): Promise<void> {
  if (!url) return;
  try {
    await navigator.clipboard.writeText(url);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="talc-dl">
    <div class="talc-dl__inner">
      <header class="talc-dl__header">
        <div class="talc-dl__mark"><BrandMark :size="54" /></div>
        <h1>{{ isEn ? "Download Talc" : "下载 Talc" }}</h1>
        <p class="talc-dl__lead">
          {{
            isEn
              ? "Official Windows x64 installers served directly from GitHub Releases."
              : "官方 Windows x64 安装包，由 GitHub Releases 提供直接下载。"
          }}
        </p>
        <div class="talc-dl__header-links">
          <a :href="path('/changelog')">{{ isEn ? "View changelog →" : "查看更新日志 →" }}</a>
          <a :href="RELEASES_PAGE_URL" target="_blank" rel="noopener noreferrer">
            GitHub Releases ↗
          </a>
        </div>
      </header>

      <!-- 通道筛选 + 最新版本结果 -->
      <section class="talc-dl__panel" aria-label="Version channel filter">
        <div class="talc-dl__filter-row">
          <div class="talc-dl__filter-copy">
            <h2>{{ isEn ? "Release channel" : "发布通道" }}</h2>
            <p>
              {{
                isEn
                  ? "Stable releases are always included. Opt into Beta or Alpha preview builds."
                  : "正式版默认始终包含，可按需勾选 Beta 或 Alpha 预览通道。"
              }}
            </p>
          </div>
          <div class="talc-dl__toggles">
            <label class="talc-dl__toggle">
              <input
                v-model="includeBeta"
                type="checkbox"
                @change="persistFilter"
              />
              <span>
                {{ isEn ? "Include Beta" : "包含 Beta" }}
                <small>{{ isEn ? "Newer, relatively tested features" : "更新一些的功能，相对稳定" }}</small>
              </span>
            </label>
            <label class="talc-dl__toggle talc-dl__toggle--alpha">
              <input
                v-model="includeAlpha"
                type="checkbox"
                @change="persistFilter"
              />
              <span>
                {{ isEn ? "Include Alpha" : "包含 Alpha" }}
                <small>{{ isEn ? "Latest development build" : "最新开发版本，可能有较多 bug" }}</small>
              </span>
            </label>
          </div>
        </div>

        <div v-if="latest" class="talc-dl__result">
          <div class="talc-dl__version-line">
            <span class="talc-dl__version">{{ latest.version }}</span>
            <span class="talc-dl__channel-pill" :class="`is-${latest.channel}`">
              {{ channelLabel }}
            </span>
            <span class="talc-dl__date">{{ formatReleaseDate(latest.publishedAt) }}</span>
          </div>
          <p class="talc-dl__result-hint">
            {{
              isEn
                ? `Latest matching version · tag ${latest.tag}`
                : `符合当前勾选条件的最新版本 · 标签 ${latest.tag}`
            }}
          </p>

          <div class="talc-dl__actions">
            <a
              class="talc-dl__primary-btn"
              :href="latest.winHtml || latest.htmlUrl"
              @click="onDownloadClick($event, latest, latest.winHtml || latest.htmlUrl)"
            >
              {{
                isEn
                  ? `Download Windows x64 (${formatFileSize(latest.winHtmlSize)})`
                  : `下载 Windows x64 安装包（${formatFileSize(latest.winHtmlSize)}）`
              }}
            </a>
            <a class="talc-dl__secondary-btn" :href="path('/changelog')">
              {{ isEn ? "Release notes" : "查看本版说明" }}
            </a>
          </div>

          <!-- GitHub 下载直链展示与复制 -->
          <div class="talc-dl__direct-url" v-if="latest.winHtml">
            <span class="talc-dl__direct-label">{{ isEn ? "Direct link" : "GitHub 下载直链" }}</span>
            <code>{{ latest.winHtml }}</code>
            <button type="button" class="talc-dl__copy-btn" @click="copyLink(latest.winHtml)">
              {{ copied ? (isEn ? "Copied" : "已复制") : (isEn ? "Copy" : "复制") }}
            </button>
          </div>

          <div class="talc-dl__extra-links">
            <a
              v-if="latest.winNsis"
              :href="latest.winNsis"
              @click="onDownloadClick($event, latest, latest.winNsis)"
            >
              NSIS {{ isEn ? "installer" : "安装包" }}（{{ formatFileSize(latest.winNsisSize) }}）
            </a>
            <a v-if="latest.sha256" :href="latest.sha256" target="_blank" rel="noopener noreferrer">
              SHA256SUMS.txt
            </a>
            <a :href="latest.htmlUrl" target="_blank" rel="noopener noreferrer">
              {{ isEn ? "View on GitHub" : "在 GitHub 查看" }} ↗
            </a>
          </div>
        </div>

        <div v-else class="talc-dl__empty">
          <p>
            {{
              isEn
                ? "No release matches the selected channels yet. Enable a preview channel or check GitHub Releases."
                : "当前勾选范围内暂无匹配的发布版本，可开启 Alpha / Beta 预览通道后查看最新开发版。"
            }}
          </p>
          <div class="talc-dl__empty-actions">
            <button
              type="button"
              class="talc-dl__secondary-btn"
              @click="includeAlpha = true; persistFilter()"
            >
              {{ isEn ? "Enable Alpha" : "开启 Alpha 通道" }}
            </button>
            <a class="talc-dl__secondary-btn" :href="RELEASES_PAGE_URL" target="_blank" rel="noopener noreferrer">
              GitHub Releases ↗
            </a>
          </div>
        </div>
      </section>

      <!-- 三大平台支持情况 -->
      <section class="talc-dl__platforms">
        <article class="talc-dl__os-card">
          <div class="talc-dl__os-head">
            <h3>Windows</h3>
            <span class="talc-dl__os-status is-ready">{{ isEn ? "Available" : "可下载" }}</span>
          </div>
          <p class="talc-dl__os-desc">Windows 10 / 11（x64）</p>
          <a
            v-if="latest"
            class="talc-dl__os-btn"
            :href="latest.winHtml || latest.htmlUrl"
            @click="onDownloadClick($event, latest, latest.winHtml || latest.htmlUrl)"
          >
            {{ isEn ? `Download ${latest.version}` : `下载 ${latest.version}` }}
          </a>
          <span v-else class="talc-dl__os-btn is-disabled">{{ isEn ? "Select a channel above" : "请先开启通道" }}</span>
        </article>

        <article class="talc-dl__os-card is-soon">
          <div class="talc-dl__os-head">
            <h3>macOS</h3>
            <span class="talc-dl__os-status is-soon">comming soon</span>
          </div>
          <p class="talc-dl__os-desc">Apple Silicon / Intel</p>
          <p class="talc-dl__os-note">
            {{ isEn ? "macOS build is not available yet." : "macOS 版本正在筹备中，暂未开放下载。" }}
          </p>
          <span class="talc-dl__os-btn is-disabled">comming soon</span>
        </article>

        <article class="talc-dl__os-card is-soon">
          <div class="talc-dl__os-head">
            <h3>Linux</h3>
            <span class="talc-dl__os-status is-soon">comming soon</span>
          </div>
          <p class="talc-dl__os-desc">AppImage / deb（规划中）</p>
          <p class="talc-dl__os-note">
            {{ isEn ? "Linux build is not available yet." : "Linux 版本正在筹备中，暂未开放下载。" }}
          </p>
          <span class="talc-dl__os-btn is-disabled">comming soon</span>
        </article>
      </section>

      <p class="talc-dl__footnote">
        {{
          isEn
            ? "All downloads redirect directly to github.com/leipishu/Talc/releases. Linux and macOS builds are marked as comming soon."
            : "所有安装包均直接跳转至 github.com/leipishu/Talc/releases 下载。macOS 与 Linux 目前均为 comming soon。"
        }}
      </p>
    </div>

    <AlphaDownloadConfirm
      :open="modalOpen"
      :is-en="isEn"
      :file-name="pendingItem?.winHtmlName || ''"
      :has-beta="Boolean(latestBeta?.winHtml)"
      :has-stable="Boolean(latestStable?.winHtml)"
      @close="modalOpen = false"
      @confirm="confirmAlphaDownload"
      @switch-channel="switchToChannel"
    />
  </div>
</template>

<style scoped>
.talc-dl {
  width: 100%;
  padding: 56px 24px 24px;
}
.talc-dl__inner {
  max-width: 980px;
  margin: 0 auto;
}
.talc-dl__header {
  text-align: center;
  margin-bottom: 36px;
}
.talc-dl__mark {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}
.talc-dl__header h1 {
  margin: 0 0 10px;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.025em;
  border: none;
}
.talc-dl__lead {
  margin: 0;
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.talc-dl__header-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 14px;
  font-size: 13.5px;
}
.talc-dl__header-links a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.talc-dl__panel {
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  padding: 28px 32px;
  margin-bottom: 24px;
}
.talc-dl__filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.talc-dl__filter-copy h2 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 600;
  border: none;
}
.talc-dl__filter-copy p {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.talc-dl__toggles {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.talc-dl__toggle {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  cursor: pointer;
  user-select: none;
}
.talc-dl__toggle input {
  margin: 2px 0 0;
  accent-color: var(--talc-accent-base);
  width: 15px;
  height: 15px;
  cursor: pointer;
}
.talc-dl__toggle span {
  display: flex;
  flex-direction: column;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.talc-dl__toggle small {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}
.talc-dl__toggle--alpha input {
  accent-color: #c78b32;
}
.talc-dl__result {
  padding-top: 22px;
}
.talc-dl__version-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.talc-dl__version {
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-1);
}
.talc-dl__channel-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}
.talc-dl__channel-pill.is-release {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.talc-dl__channel-pill.is-beta {
  color: #3b6ea5;
  background: rgba(59, 110, 165, 0.13);
}
.talc-dl__channel-pill.is-alpha {
  color: #a8620f;
  background: rgba(217, 161, 90, 0.17);
}
.talc-dl__date {
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}
.talc-dl__result-hint {
  margin: 6px 0 18px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.talc-dl__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.talc-dl__primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 22px;
  border-radius: 8px;
  background: var(--talc-accent-base);
  color: #fff !important;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
}
.talc-dl__primary-btn:hover {
  background: #6c8a74;
}
.talc-dl__secondary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 18px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
}
.talc-dl__direct-url {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
}
.talc-dl__direct-label {
  flex: none;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-3);
}
.talc-dl__direct-url code {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  white-space: nowrap;
  background: transparent;
  padding: 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.talc-dl__copy-btn {
  flex: none;
  padding: 3px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  cursor: pointer;
}
.talc-dl__extra-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 14px;
  font-size: 12.5px;
}
.talc-dl__extra-links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.talc-dl__extra-links a:hover {
  color: var(--vp-c-brand-1);
}
.talc-dl__empty {
  padding-top: 22px;
}
.talc-dl__empty p {
  margin: 0 0 14px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.talc-dl__empty-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.talc-dl__platforms {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.talc-dl__os-card {
  padding: 22px 22px 20px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
}
.talc-dl__os-card.is-soon {
  border-style: dashed;
}
.talc-dl__os-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.talc-dl__os-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  border: none;
}
.talc-dl__os-status {
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
}
.talc-dl__os-status.is-ready {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.talc-dl__os-status.is-soon {
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-elevated, rgba(120, 120, 128, 0.12));
  border: 1px solid var(--vp-c-border);
}
.talc-dl__os-desc {
  margin: 8px 0 14px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}
.talc-dl__os-note {
  margin: 0 0 14px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  flex: 1;
}
.talc-dl__os-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none !important;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-1) !important;
  margin-top: auto;
}
.talc-dl__os-btn:hover {
  border-color: var(--vp-c-brand-1);
}
.talc-dl__os-btn.is-disabled {
  color: var(--vp-c-text-3) !important;
  background: rgba(120, 120, 128, 0.08);
  cursor: not-allowed;
}
.talc-dl__os-btn.is-disabled:hover {
  border-color: var(--vp-c-border);
}
.talc-dl__footnote {
  margin: 20px 0 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}
@media (max-width: 820px) {
  .talc-dl__platforms {
    grid-template-columns: 1fr;
  }
  .talc-dl__panel {
    padding: 22px 20px;
  }
  .talc-dl__version {
    font-size: 25px;
  }
}
</style>
