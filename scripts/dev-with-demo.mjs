#!/usr/bin/env node
// 一键同时启动：
//   - Talc 内嵌演示开发服务器（http://127.0.0.1:5183/demo-app/，base=/demo-app/）
//   - VitePress 官网开发服务器（http://127.0.0.1:5174，/demo-app 由 VitePress 同源代理到 5183）
//
// 用法：在 talc-website/ 目录下执行 `pnpm run dev:proxy-demo`（本地验收最方便的一条命令）。

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveTalcRoot, ensureTalcDeps } from "./build-site.mjs";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = resolve(SCRIPT_DIR, "..");

const talcRoot = resolveTalcRoot();
ensureTalcDeps(talcRoot);

const children = [];
function start(name, command, args, cwd, env = {}) {
  const child = spawn(command, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  child.on("exit", (code) => {
    console.log(`[dev-with-demo] ${name} 退出（code=${code}）`);
    shutdown(code ?? 0);
  });
  children.push(child);
  return child;
}

let stopping = false;
function shutdown(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    try {
      if (process.platform === "win32") {
        spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      } else {
        child.kill("SIGTERM");
      }
    } catch {
      // 忽略退出竞态
    }
  }
  setTimeout(() => process.exit(code), 400).unref();
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

start(
  "talc-demo",
  process.execPath,
  [
    join(talcRoot, "node_modules/vite/bin/vite.js"),
    "--host",
    "127.0.0.1",
    "--port",
    "5183",
    "--strictPort",
  ],
  talcRoot,
  { TALC_DEMO_BASE: "/demo-app/" },
);

if (!existsSync(join(SITE_DIR, "node_modules/vitepress/bin/vitepress.js"))) {
  console.error("请先在 talc-website 目录运行 pnpm install");
  shutdown(1);
}

start(
  "vitepress",
  process.execPath,
  [
    join(SITE_DIR, "node_modules/vitepress/bin/vitepress.js"),
    "dev",
    "--host",
    "127.0.0.1",
    "--port",
    "5174",
    "--strictPort",
  ],
  SITE_DIR,
);
