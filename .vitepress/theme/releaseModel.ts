// 发布版本纯逻辑（不依赖 Vue，浏览器组件与构建期快照脚本共用）：
// 通道识别（release / beta / alpha）、语义化版本比较、alpha/beta 开关过滤、
// GitHub Releases API 映射与安全 Markdown 渲染。

export type ReleaseChannel = "release" | "beta" | "alpha";

export interface ChannelFilter {
  includeAlpha: boolean;
  includeBeta: boolean;
}

export interface ReleaseEntry {
  tag: string;
  version: string;
  name: string;
  channel: ReleaseChannel;
  isPrerelease: boolean;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  /** Windows HTML 向导安装器 GitHub 下载直链（主推安装包）。 */
  winHtml: string | null;
  winHtmlName: string;
  winHtmlSize: number;
  /** Windows NSIS 安装器 GitHub 下载直链。 */
  winNsis: string | null;
  winNsisName: string;
  winNsisSize: number;
  sha256: string | null;
}

export const RELEASES_API_URL =
  "https://api.github.com/repos/leipishu/Talc/releases?per_page=100";
export const RELEASES_PAGE_URL = "https://github.com/leipishu/Talc/releases";

interface RawAsset {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
}

interface RawRelease {
  tag_name?: unknown;
  name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  created_at?: unknown;
  html_url?: unknown;
  body?: unknown;
  assets?: unknown;
}

/** 从 tag（如 v0.1.0-alpha-1）去掉前缀 v。 */
export function stripTagPrefix(tag: string): string {
  return tag.trim().replace(/^v/i, "");
}

/** 识别发布通道：含 alpha 字样为 alpha，含 beta 字样为 beta，其余按 GitHub prerelease 标记归类。 */
export function detectChannel(version: string, prereleaseFlag = false): ReleaseChannel {
  const lower = version.toLowerCase();
  if (lower.includes("alpha")) return "alpha";
  if (lower.includes("beta")) return "beta";
  return prereleaseFlag ? "beta" : "release";
}

function compareTokenStrings(a: string, b: string): number {
  const rank = (s: string): number => (s === "alpha" ? 1 : s === "beta" ? 2 : s === "rc" ? 3 : 10);
  if (rank(a) !== rank(b)) return rank(a) - rank(b);
  return a === b ? 0 : a < b ? -1 : 1;
}

/** 语义化版本比较：返回正数表示 a 比 b 新；兼容 0.1.0-alpha-1 与 0.1.0-alpha.1 两种写法。 */
export function compareVersions(a: string, b: string): number {
  const parse = (v: string) => {
    const [corePart, ...preParts] = stripTagPrefix(v).split("-");
    const nums = corePart.split(".").map((n) => Number.parseInt(n, 10) || 0);
    while (nums.length < 3) nums.push(0);
    const pre = preParts.length > 0 ? preParts.join("-").split(/[.-]/).filter(Boolean) : [];
    return { nums: nums.slice(0, 3), pre };
  };
  const pa = parse(a);
  const pb = parse(b);
  for (let i = 0; i < 3; i += 1) {
    if (pa.nums[i] !== pb.nums[i]) return pa.nums[i] - pb.nums[i];
  }
  if (pa.pre.length === 0 && pb.pre.length === 0) return 0;
  if (pa.pre.length === 0) return 1;
  if (pb.pre.length === 0) return -1;

  const len = Math.min(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i += 1) {
    const ta = pa.pre[i];
    const tb = pb.pre[i];
    if (ta === tb) continue;
    const na = /^\d+$/.test(ta);
    const nb = /^\d+$/.test(tb);
    if (na && nb) return Number(ta) - Number(tb);
    if (na !== nb) return na ? -1 : 1;
    return compareTokenStrings(ta, tb);
  }
  return pa.pre.length - pb.pre.length;
}

/** 按「包含 Alpha / 包含 Beta」开关过滤发布（正式版始终保留），并返回从新到旧的排序副本。 */
export function filterReleasesByChannel(
  releases: readonly ReleaseEntry[],
  filter: ChannelFilter,
): ReleaseEntry[] {
  return releases
    .filter((item) => {
      if (item.channel === "release") return true;
      if (item.channel === "beta") return filter.includeBeta;
      return filter.includeAlpha;
    })
    .slice()
    .sort((a, b) => {
      const cmp = compareVersions(b.version, a.version);
      if (cmp !== 0) return cmp;
      return (b.publishedAt || "").localeCompare(a.publishedAt || "");
    });
}

/** 计算当前勾选条件下应当给出的最新版本（池为空时返回 null）。 */
export function pickLatestRelease(
  releases: readonly ReleaseEntry[],
  filter: ChannelFilter,
): ReleaseEntry | null {
  return filterReleasesByChannel(releases, filter)[0] ?? null;
}

function pickAsset(assets: RawAsset[], predicate: (name: string) => boolean) {
  const hit = assets.find((item) => {
    const name = typeof item?.name === "string" ? item.name : "";
    return predicate(name) && typeof item?.browser_download_url === "string";
  });
  if (!hit) return { url: null as string | null, name: "", size: 0 };
  return {
    url: String(hit.browser_download_url),
    name: String(hit.name),
    size: typeof hit.size === "number" ? hit.size : 0,
  };
}

/** 把 GitHub /repos/.../releases 返回的 JSON 映射为 ReleaseEntry 列表（剔除草稿、按版本排序）。 */
export function mapGithubReleases(payload: unknown): ReleaseEntry[] {
  if (!Array.isArray(payload)) return [];
  const result: ReleaseEntry[] = [];
  for (const item of payload as RawRelease[]) {
    if (!item || typeof item.tag_name !== "string" || item.draft === true) continue;
    const tag = item.tag_name;
    const version = stripTagPrefix(tag);
    const isPrerelease = item.prerelease === true;
    const channel = detectChannel(version, isPrerelease);
    const assets: RawAsset[] = Array.isArray(item.assets) ? (item.assets as RawAsset[]) : [];
    const htmlAsset = pickAsset(
      assets,
      (name) =>
        /^Talc_.+_x64-setup\.exe$/i.test(name) && !name.toLowerCase().includes("-nsis-"),
    );
    const fallbackExe =
      !htmlAsset.url
        ? pickAsset(assets, (name) => name.toLowerCase().endsWith(".exe"))
        : htmlAsset;
    const nsisAsset = pickAsset(assets, (name) =>
      /nsis/i.test(name) && name.toLowerCase().endsWith(".exe"),
    );
    const checksumAsset = pickAsset(assets, (name) => name.toLowerCase() === "sha256sums.txt");

    result.push({
      tag,
      version,
      name: typeof item.name === "string" && item.name.trim() ? item.name.trim() : tag,
      channel,
      isPrerelease,
      publishedAt:
        typeof item.published_at === "string"
          ? item.published_at
          : typeof item.created_at === "string"
            ? item.created_at
            : "",
      htmlUrl:
        typeof item.html_url === "string"
          ? item.html_url
          : `https://github.com/leipishu/Talc/releases/tag/${encodeURIComponent(tag)}`,
      body: typeof item.body === "string" ? item.body : "",
      winHtml: htmlAsset.url ?? fallbackExe.url,
      winHtmlName: htmlAsset.name || fallbackExe.name || "Talc-setup.exe",
      winHtmlSize: htmlAsset.size || fallbackExe.size,
      winNsis: nsisAsset.url,
      winNsisName: nsisAsset.name,
      winNsisSize: nsisAsset.size,
      sha256: checksumAsset.url,
    });
  }
  return result.sort((a, b) => compareVersions(b.version, a.version));
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatReleaseDate(iso: string): string {
  if (!iso) return "";
  if (/^\d{4}-\d{2}-\d{2}/.test(iso)) return iso.slice(0, 10);
  return iso;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(escapedText: string): string {
  let html = escapedText.replace(
    /`([^`]+)`/g,
    (_match, code: string) => `<code>${code}</code>`,
  );
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return html;
}

/**
 * 把 Release body（Markdown）渲染成 HTML。
 * 先整体转义 HTML 再套用受支持的行内/列表标记，杜绝任何原始标签或脚本注入（v-html 安全）。
 */
export function renderReleaseNotes(markdown: string): string {
  const lines = (markdown || "").replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  let listOpen = false;

  const closeList = () => {
    if (listOpen) {
      out.push("</ul>");
      listOpen = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (trimmed === "---") {
      closeList();
      continue;
    }
    const bullet = /^[-*]\s+(.+)$/.exec(trimmed);
    if (bullet) {
      if (!listOpen) {
        out.push('<ul class="notes-list">');
        listOpen = true;
      }
      out.push(`<li>${renderInline(escapeHtml(bullet[1]))}</li>`);
      continue;
    }
    closeList();
    const heading = /^#{2,4}\s+(.+)$/.exec(trimmed);
    if (heading) {
      out.push(`<p class="notes-subhead">${renderInline(escapeHtml(heading[1]))}</p>`);
    } else {
      out.push(`<p>${renderInline(escapeHtml(trimmed))}</p>`);
    }
  }
  closeList();
  return out.join("");
}
