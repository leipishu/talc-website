#!/usr/bin/env node
// 构建前从 GitHub Releases API 拉取发布快照，写入 .vitepress/releases.json 供页面首屏同步渲染。
// 设计原则：拉取失败（限流 / 断网 / Node 版本不支持直接导入 .ts）绝不中断网站构建——
// 保留已有快照文件（没有则写空数组），浏览器端挂载后还会实时请求 GitHub API 更新到最新发布。

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = join(SCRIPT_DIR, "..");
const SNAPSHOT_PATH = join(SITE_DIR, ".vitepress", "releases.json");
const API_URL = "https://api.github.com/repos/leipishu/Talc/releases?per_page=100";

async function main() {
  try {
    const { mapGithubReleases } = await import("../.vitepress/theme/releaseModel.ts");
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "talc-website-build",
    };
    const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(API_URL, {
      headers,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      throw new Error(`GitHub Releases API 返回 HTTP ${response.status}`);
    }
    const payload = await response.json();
    const mapped = mapGithubReleases(payload);
    writeFileSync(SNAPSHOT_PATH, `${JSON.stringify(mapped, null, 2)}\n`, "utf8");
    console.log(`[releases] 已写入 ${mapped.length} 条发布快照到 .vitepress/releases.json`);
    return;
  } catch (error) {
    console.warn(
      `[releases] 发布快照拉取跳过：${error instanceof Error ? error.message : String(error)}`,
    );
  }

  if (!existsSync(SNAPSHOT_PATH)) {
    writeFileSync(SNAPSHOT_PATH, "[]\n", "utf8");
    console.log("[releases] 已创建空快照兜底文件 .vitepress/releases.json");
  } else {
    console.log(`[releases] 沿用现有快照（${JSON.parse(readFileSync(SNAPSHOT_PATH, "utf8")).length} 条）`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
