import { computed, onMounted, ref } from "vue";
import {
  RELEASES_API_URL,
  mapGithubReleases,
  type ReleaseEntry,
} from "./releaseModel";
import snapshotJson from "../releases.json";

// 模块级共享状态：下载页、更新日志页与组件切换语言时共享同一份数据与一次拉取请求。
const releases = ref<ReleaseEntry[]>(Array.isArray(snapshotJson) ? (snapshotJson as ReleaseEntry[]) : []);
const liveUpdated = ref(false);
const refreshFailed = ref(false);
let lastFetchAt = 0;
let inflight: Promise<void> | null = null;

async function fetchFromGithub(): Promise<void> {
  if (inflight) return inflight;
  lastFetchAt = Date.now();
  inflight = (async () => {
    try {
      const response = await fetch(RELEASES_API_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const mapped = mapGithubReleases(await response.json());
      if (mapped.length > 0) {
        releases.value = mapped;
        liveUpdated.value = true;
      }
      refreshFailed.value = false;
    } catch {
      // 快照兜底已经可正常展示与下载，不弹报错阻断用户，只记录轻量提示标记。
      refreshFailed.value = true;
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

export function useReleases() {
  onMounted(() => {
    // 每次页面打开时尝试获取 GitHub 最新发布（1 分钟内重复进入不重复请求），
    // 这样即使官网还没重新构建，刚发布的版本也会立即出现在最新版和更新日志里。
    if (Date.now() - lastFetchAt > 60_000) void fetchFromGithub();
  });

  return {
    releases: computed(() => releases.value),
    liveUpdated: computed(() => liveUpdated.value),
    refreshFailed: computed(() => refreshFailed.value),
    refreshNow: fetchFromGithub,
  };
}
