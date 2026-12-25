<script setup lang="ts">
import { computed, ref } from "vue";
import {
  RELEASES_PAGE_URL,
  formatFileSize,
  formatReleaseDate,
  renderReleaseNotes,
  type ReleaseChannel,
  type ReleaseEntry,
} from "../releaseModel";
import { useLocale } from "../useLocale";
import { useReleases } from "../useReleases";
import BrandMark from "./BrandMark.vue";
import AlphaDownloadConfirm from "./AlphaDownloadConfirm.vue";

type FilterId = "all" | ReleaseChannel;

const { isEn, path } = useLocale();
const { releases } = useReleases();
const activeFilter = ref<FilterId>("all");

const filterOptions = computed(() => [
  { id: "all" as const, label: isEn.value ? "All" : "全部" },
  { id: "release" as const, label: isEn.value ? "Stable" : "正式版" },
  { id: "beta" as const, label: "Beta" },
  { id: "alpha" as const, label: "Alpha" },
]);

const visibleReleases = computed(() => {
  if (activeFilter.value === "all") return releases.value;
  return releases.value.filter((item) => item.channel === activeFilter.value);
});

function channelText(channel: ReleaseChannel): string {
  if (channel === "alpha") return "Alpha";
  if (channel === "beta") return "Beta";
  return isEn.value ? "Stable" : "正式版";
}

const modalOpen = ref(false);
const pendingItem = ref<ReleaseEntry | null>(null);
const pendingUrl = ref("");

function onDownloadClick(event: MouseEvent, item: ReleaseEntry, url: string | null): void {
  if (!url) {
    event.preventDefault();
    return;
  }
  if (item.channel === "alpha") {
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
  const target = releases.value.find(
    (item) => item.channel === (channel === "beta" ? "beta" : "release") && item.winHtml,
  );
  if (target?.winHtml) window.location.href = target.winHtml;
}
</script>

<template>
  <div class="talc-cl">
    <div class="talc-cl__inner">
      <header class="talc-cl__header">
        <div class="talc-cl__mark"><BrandMark :size="50" /></div>
        <h1>{{ isEn ? "Changelog" : "更新日志" }}</h1>
        <p class="talc-cl__lead">
          {{
            isEn
              ? "All release notes synced from GitHub Releases, including stable, Beta and Alpha builds."
              : "与 GitHub Releases 同步的版本更新说明，包含正式版、Beta 与 Alpha。"
          }}
        </p>
        <div class="talc-cl__header-links">
          <a :href="path('/download')">{{ isEn ? "Download Talc →" : "前往下载页 →" }}</a>
          <a :href="RELEASES_PAGE_URL" target="_blank" rel="noopener noreferrer">
            GitHub Releases ↗
          </a>
        </div>
      </header>

      <div class="talc-cl__filters" role="group" aria-label="Filter releases">
        <button
          v-for="option in filterOptions"
          :key="option.id"
          type="button"
          class="talc-cl__filter-chip"
          :class="{ 'is-active': activeFilter === option.id }"
          @click="activeFilter = option.id"
        >
          {{ option.label }}
        </button>
      </div>

      <div v-if="visibleReleases.length > 0" class="talc-cl__list">
        <article v-for="item in visibleReleases" :key="item.tag" class="talc-cl__entry">
          <div class="talc-cl__meta">
            <span class="talc-cl__version">{{ item.version }}</span>
            <span class="talc-cl__pill" :class="`is-${item.channel}`">
              {{ channelText(item.channel) }}
            </span>
            <span class="talc-cl__date">{{ formatReleaseDate(item.publishedAt) }}</span>
          </div>
          <div class="talc-cl__card">
            <div class="talc-cl__card-head">
              <h2>{{ item.name }}</h2>
              <code class="talc-cl__tag">{{ item.tag }}</code>
            </div>

            <div
              v-if="item.body.trim()"
              class="talc-cl__notes"
              v-html="renderReleaseNotes(item.body)"
            />
            <p v-else class="talc-cl__empty-notes">
              {{ isEn ? "No release notes provided." : "该版本未提供额外更新说明。" }}
            </p>

            <div class="talc-cl__card-links">
              <a
                v-if="item.winHtml"
                class="talc-cl__download"
                :href="item.winHtml"
                @click="onDownloadClick($event, item, item.winHtml)"
              >
                {{ isEn ? "Download Windows" : "下载 Windows 安装包" }}
                <span v-if="item.winHtmlSize">（{{ formatFileSize(item.winHtmlSize) }}）</span>
              </a>
              <a
                v-if="item.winNsis"
                :href="item.winNsis"
                @click="onDownloadClick($event, item, item.winNsis)"
              >
                NSIS
              </a>
              <a v-if="item.sha256" :href="item.sha256" target="_blank" rel="noopener noreferrer">
                SHA256SUMS
              </a>
              <a :href="item.htmlUrl" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </article>
      </div>

      <p v-else class="talc-cl__none">
        {{ isEn ? "No releases in this channel yet." : "该通道下暂时还没有发布记录。" }}
      </p>
    </div>

    <AlphaDownloadConfirm
      :open="modalOpen"
      :is-en="isEn"
      :file-name="pendingItem?.winHtmlName || ''"
      :has-beta="releases.some((r) => r.channel === 'beta' && Boolean(r.winHtml))"
      :has-stable="releases.some((r) => r.channel === 'release' && Boolean(r.winHtml))"
      @close="modalOpen = false"
      @confirm="confirmAlphaDownload"
      @switch-channel="switchToChannel"
    />
  </div>
</template>

<style scoped>
.talc-cl {
  width: 100%;
  padding: 56px 24px 24px;
}
.talc-cl__inner {
  max-width: 900px;
  margin: 0 auto;
}
.talc-cl__header {
  text-align: center;
  margin-bottom: 28px;
}
.talc-cl__mark {
  display: flex;
  justify-content: center;
  margin-bottom: 14px;
}
.talc-cl__header h1 {
  margin: 0 0 10px;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.025em;
  border: none;
}
.talc-cl__lead {
  margin: 0;
  font-size: 15px;
  color: var(--vp-c-text-2);
}
.talc-cl__header-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 14px;
  font-size: 13.5px;
}
.talc-cl__header-links a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.talc-cl__filters {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}
.talc-cl__filter-chip {
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.talc-cl__filter-chip.is-active {
  background: var(--talc-accent-base);
  border-color: var(--talc-accent-base);
  color: #fff;
}
.talc-cl__list {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.talc-cl__entry {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.talc-cl__meta {
  display: flex;
  align-items: center;
  gap: 10px;
}
.talc-cl__version {
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}
.talc-cl__pill {
  padding: 1px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
}
.talc-cl__pill.is-release {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.talc-cl__pill.is-beta {
  color: #3b6ea5;
  background: rgba(59, 110, 165, 0.13);
}
.talc-cl__pill.is-alpha {
  color: #a8620f;
  background: rgba(217, 161, 90, 0.17);
}
.talc-cl__date {
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}
.talc-cl__card {
  padding: 24px 28px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
}
.talc-cl__card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.talc-cl__card-head h2 {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
}
.talc-cl__tag {
  background: transparent;
  padding: 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.talc-cl__notes {
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
}
.talc-cl__notes :deep(.notes-list) {
  margin: 8px 0;
  padding-left: 22px;
  list-style: disc;
}
.talc-cl__notes :deep(.notes-list li) {
  margin: 4px 0;
}
.talc-cl__notes :deep(.notes-subhead) {
  margin: 14px 0 6px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.talc-cl__notes :deep(p) {
  margin: 8px 0;
}
.talc-cl__notes :deep(code) {
  font-size: 0.92em;
}
.talc-cl__empty-notes {
  color: var(--vp-c-text-3);
  font-size: 13.5px;
}
.talc-cl__card-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 13px;
}
.talc-cl__card-links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.talc-cl__card-links a:hover {
  color: var(--vp-c-brand-1);
}
.talc-cl__card-links a.talc-cl__download {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.talc-cl__none {
  text-align: center;
  padding: 36px 0;
  color: var(--vp-c-text-3);
}
</style>
