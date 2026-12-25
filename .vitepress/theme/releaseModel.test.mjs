// 纯逻辑单测：node --test .vitepress/theme/releaseModel.test.mjs
import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import {
  compareVersions,
  detectChannel,
  filterReleasesByChannel,
  mapGithubReleases,
  pickLatestRelease,
  renderReleaseNotes,
} from "./releaseModel.ts";

function entry(version, overrides = {}) {
  return mapGithubReleases([
    {
      tag_name: `v${version}`,
      name: `Talc v${version}`,
      prerelease: version.includes("-alpha") || version.includes("-beta"),
      published_at: "2026-12-25T09:30:00Z",
      body: "- 测试",
      assets: [
        {
          name: `Talc_${version}_x64-setup.exe`,
          browser_download_url: `https://github.com/leipishu/Talc/releases/download/v${version}/Talc_${version}_x64-setup.exe`,
          size: 9440768,
        },
        {
          name: `Talc_${version}_x64-nsis-setup.exe`,
          browser_download_url: `https://github.com/leipishu/Talc/releases/download/v${version}/Talc_${version}_x64-nsis-setup.exe`,
          size: 6282925,
        },
        {
          name: "SHA256SUMS.txt",
          browser_download_url: `https://github.com/leipishu/Talc/releases/download/v${version}/SHA256SUMS.txt`,
          size: 200,
        },
      ],
      ...overrides,
    },
  ])[0];
}

describe("releaseModel", () => {
  it("detects alpha / beta / release channels", () => {
    assert.equal(detectChannel("0.1.0-alpha-1", true), "alpha");
    assert.equal(detectChannel("0.1.0-beta-2", true), "beta");
    assert.equal(detectChannel("0.1.0", false), "release");
  });

  it("compares hyphenated and dotted prerelease versions numerically", () => {
    assert.ok(compareVersions("0.1.0-alpha-10", "0.1.0-alpha-2") > 0);
    assert.ok(compareVersions("0.1.0-beta-1", "0.1.0-alpha-99") > 0);
    assert.ok(compareVersions("0.1.0", "0.1.0-beta-5") > 0);
    assert.ok(compareVersions("0.2.0", "0.1.0") > 0);
    assert.equal(compareVersions("0.1.0-alpha-1", "0.1.0-alpha.1"), 0);
  });

  it("filters latest release by includeAlpha / includeBeta switches", () => {
    const pool = [
      entry("0.1.0-alpha-1"),
      entry("0.1.0-beta-2"),
      entry("0.2.0-alpha-1"),
    ];
    // 全不勾选 → 没有正式版时池为空，返回 null
    assert.equal(
      pickLatestRelease(pool, { includeAlpha: false, includeBeta: false }),
      null,
    );
    // 仅包含 beta（叠加正式版）→ 选 beta-2，不选 alpha
    assert.equal(
      pickLatestRelease(pool, { includeAlpha: false, includeBeta: true })?.version,
      "0.1.0-beta-2",
    );
    // 同时勾选 alpha + beta → 选最新的 0.2.0-alpha-1
    assert.equal(
      pickLatestRelease(pool, { includeAlpha: true, includeBeta: true })?.version,
      "0.2.0-alpha-1",
    );
    // 正式版始终包含：不勾选任何预览通道时返回正式版；勾选 alpha 时包含 alpha
    const withStable = [...pool, entry("0.1.1")];
    assert.equal(
      pickLatestRelease(withStable, { includeAlpha: false, includeBeta: false })?.version,
      "0.1.1",
    );
    assert.equal(
      pickLatestRelease(withStable, { includeAlpha: true, includeBeta: false })?.version,
      "0.2.0-alpha-1",
    );
    assert.equal(filterReleasesByChannel(withStable, { includeAlpha: false, includeBeta: false }).length, 1);
  });

  it("maps GitHub asset direct download URLs and excludes drafts", () => {
    const raw = [
      { tag_name: "v0.1.0", draft: true, assets: [] },
      {
        tag_name: "v0.1.0-alpha-1",
        name: "Talc v0.1.0-alpha-1",
        draft: false,
        prerelease: true,
        body: "",
        assets: [
          {
            name: "Talc_0.1.0-alpha-1_x64-setup.exe",
            browser_download_url:
              "https://github.com/leipishu/Talc/releases/download/v0.1.0-alpha-1/Talc_0.1.0-alpha-1_x64-setup.exe",
            size: 100,
          },
          {
            name: "Talc_0.1.0-alpha-1_x64-nsis-setup.exe",
            browser_download_url:
              "https://github.com/leipishu/Talc/releases/download/v0.1.0-alpha-1/Talc_0.1.0-alpha-1_x64-nsis-setup.exe",
            size: 50,
          },
        ],
      },
    ];
    const mapped = mapGithubReleases(raw);
    assert.equal(mapped.length, 1);
    assert.equal(mapped[0].channel, "alpha");
    assert.ok(mapped[0].winHtml.endsWith("/Talc_0.1.0-alpha-1_x64-setup.exe"));
    assert.ok(!mapped[0].winHtml.includes("-nsis-"));
    assert.ok(mapped[0].winNsis.endsWith("-nsis-setup.exe"));
  });

  it("escapes HTML in release notes to prevent injection", () => {
    const html = renderReleaseNotes('- 修复 <img src=x onerror=alert(1)> 与 **加粗** 和 `code`\n- [链接](https://github.com/leipishu/Talc)');
    assert.ok(!html.includes("<img"));
    assert.ok(html.includes("&lt;img"));
    assert.ok(html.includes("<strong>加粗</strong>"));
    assert.ok(html.includes('<ul class="notes-list"><li>'));
  });
});
