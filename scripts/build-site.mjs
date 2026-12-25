#!/usr/bin/env node
// 官网生产构建编排（本地、GitHub Actions、Vercel 三处共用同一个脚本）：
//   1. 解析 Talc 应用源码目录（优先当前仓库父目录的子模块宿主 checkout，其次显式 env，最后按需浅克隆）；
//   2. 确保应用前端依赖已安装，以子路径 base（默认 /demo-app/）构建内嵌演示包；
//   3. 构建 VitePress 站点；
//   4. 把内嵌演示包原样合并进 `.vitepress/dist/demo-app/`，使 `/demo` 与首页内嵌区块完全同源 iframe 可用。

import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = resolve(SCRIPT_DIR, "..");
const CACHE_DIR = join(SITE_DIR, ".cache");
const DEMO_OUT = join(CACHE_DIR, "demo-app");

let DEMO_BASE =
  process.env.TALC_DEMO_BASE ||
  (process.env.VP_BASE && process.env.VP_BASE !== "/"
    ? `${process.env.VP_BASE.replace(/\/+$/, "")}/demo-app/`
    : "/demo-app/");
if (!DEMO_BASE.startsWith("/")) DEMO_BASE = `/${DEMO_BASE}`;
if (!DEMO_BASE.endsWith("/")) DEMO_BASE = `${DEMO_BASE}/`;

function isTalcRoot(dir) {
  if (!dir || !existsSync(join(dir, "package.json"))) return false;
  try {
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    return (
      pkg.name === "talc" &&
      existsSync(join(dir, "src/main.tsx")) &&
      existsSync(join(dir, "vite.config.ts"))
    );
  } catch {
    return false;
  }
}

function run(command, args, options = {}) {
  const { shell = false, ...rest } = options;
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell,
    ...rest,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`命令失败（exit=${result.status}）：${command} ${args.join(" ")}`);
}

function runPnpm(args, cwd) {
  run("pnpm", args, { cwd, shell: process.platform === "win32" });
}

function readPinnedRef() {
  if (process.env.TALC_DEMO_REF) return process.env.TALC_DEMO_REF;
  const pinFile = join(SITE_DIR, ".talc-demo-ref");
  if (existsSync(pinFile)) return readFileSync(pinFile, "utf8").trim() || "main";
  return "main";
}

function clearCachedSource(target) {
  // Vercel 等带构建缓存的平台会把 .cache 带回下一次构建，但可能不含 .git 或只留下半成品目录；
  // 直接 clone 会报 destination path already exists，必须先清理残留再克隆。
  rmSync(target, { recursive: true, force: true });
}

/** 在缓存源码目录内执行 git：设置 GIT_CEILING_DIRECTORIES 防止 .git 损坏时向上越界到宿主仓库。 */
function gitInCachedSource(args, target) {
  run("git", args, {
    cwd: target,
    env: { ...process.env, GIT_CEILING_DIRECTORIES: CACHE_DIR },
  });
}

function cloneFreshTalc(ref, repoUrl, target) {
  clearCachedSource(target);
  try {
    run("git", ["clone", "--depth", "1", "--branch", ref, repoUrl, target], { cwd: SITE_DIR });
  } catch {
    // ref 可能是具体 commit SHA：--branch 不支持 SHA，退化为 clone 后 checkout
    clearCachedSource(target);
    run("git", ["clone", "--filter=blob:none", repoUrl, target], { cwd: SITE_DIR });
    gitInCachedSource(["checkout", "--detach", ref], target);
  }
  return target;
}

export function cloneOrUpdateTalc(ref) {
  const repoUrl = process.env.TALC_REPO_URL || "https://github.com/leipishu/Talc.git";
  const target = join(CACHE_DIR, "talc-source");
  mkdirSync(CACHE_DIR, { recursive: true });
  if (existsSync(join(target, ".git"))) {
    try {
      gitInCachedSource(["fetch", "--depth", "1", "origin", ref], target);
      gitInCachedSource(["checkout", "--detach", "FETCH_HEAD"], target);
      return target;
    } catch {
      // 缓存仓库损坏或远端 ref 不可用：清理后走全新克隆
      console.warn("[build-site] 缓存的应用源码仓库不可用，清理后重新克隆。");
    }
  }
  return cloneFreshTalc(ref, repoUrl, target);
}

export function resolveTalcRoot() {
  const explicit = process.env.TALC_SOURCE_DIR
    ? isAbsolute(process.env.TALC_SOURCE_DIR)
      ? process.env.TALC_SOURCE_DIR
      : resolve(SITE_DIR, process.env.TALC_SOURCE_DIR)
    : "";
  const candidates = [explicit, resolve(SITE_DIR, ".."), resolve(SITE_DIR, "../..")];
  for (const candidate of candidates) {
    if (isTalcRoot(candidate)) return candidate;
  }
  return cloneOrUpdateTalc(readPinnedRef());
}

export function ensureTalcDeps(talcRoot) {
  if (existsSync(join(talcRoot, "node_modules/vite/package.json"))) return;
  console.log(`[build-site] 安装应用前端依赖：${talcRoot}`);
  runPnpm(["install", "--frozen-lockfile"], talcRoot);
}

function buildEmbeddedDemo(talcRoot) {
  console.log(`[build-site] 以 base=${DEMO_BASE} 构建内嵌 Demo（源码：${talcRoot}）`);
  const viteBin = join(talcRoot, "node_modules/vite/bin/vite.js");
  run(process.execPath, [viteBin, "build", "--outDir", DEMO_OUT, "--emptyOutDir"], {
    cwd: talcRoot,
    env: { ...process.env, TALC_DEMO_BASE: DEMO_BASE },
  });
}

function buildVitePress() {
  console.log("[build-site] 构建 VitePress 站点…");
  const bin = join(SITE_DIR, "node_modules/vitepress/bin/vitepress.js");
  run(process.execPath, [bin, "build", "."], { cwd: SITE_DIR });
}

function mergeDemoIntoSite() {
  const siteDist = join(SITE_DIR, ".vitepress/dist");
  const demoDest = join(siteDist, "demo-app");
  cpSync(DEMO_OUT, demoDest, { recursive: true });
  writeFileSync(join(siteDist, ".nojekyll"), "");
  const demoIndex = join(demoDest, "index.html");
  const previewIndex = join(demoDest, "demo-preview/index.html");
  if (!existsSync(demoIndex) || !existsSync(previewIndex)) {
    throw new Error("合并内嵌 Demo 后缺少 demo-app/index.html 或 demo-preview/index.html");
  }
  console.log(`[build-site] 完成：内嵌 Demo 已合并到 ${demoDest}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const talcRoot = resolveTalcRoot();
    ensureTalcDeps(talcRoot);
    buildEmbeddedDemo(talcRoot);
    // 拉取 GitHub Releases 快照（内部已容错，失败时沿用本地快照不中断构建）。
    run(process.execPath, [join(SITE_DIR, "scripts", "fetch-releases.mjs")], { cwd: SITE_DIR });
    buildVitePress();
    mergeDemoIntoSite();
  } catch (error) {
    console.error(`[build-site] 失败：${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
