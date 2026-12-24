<script setup lang="ts">
// 各编辑器/工具的简化应用图标（圆角方形底 + 代表性标识色/图形），用于对比区直观区分双方。
withDefaults(defineProps<{ kind: string; size?: number }>(), { size: 22 });
</script>

<template>
  <svg v-if="kind === 'typora'" :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="5.5" fill="#2b2b2e" />
    <text
      x="12"
      y="17"
      text-anchor="middle"
      font-family="Georgia, 'Times New Roman', serif"
      font-size="15"
      font-weight="700"
      fill="#f5f5f7"
    >
      T
    </text>
  </svg>

  <svg
    v-else-if="kind === 'iawriter'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#1b1b1f" />
    <text
      x="12"
      y="16.5"
      text-anchor="middle"
      font-family="Georgia, 'Times New Roman', serif"
      font-style="italic"
      font-size="12.5"
      font-weight="700"
      fill="#f5f5f7"
    >
      iA
    </text>
  </svg>

  <svg
    v-else-if="kind === 'obsidian'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#2a2140" />
    <path d="M12 4.2 17.2 8.6 15.6 15.8 12 19.8 8.4 15.8 6.8 8.6Z" fill="#a78bfa" />
    <path d="M12 4.2 17.2 8.6 12 11.6Z" fill="#c4b5fd" />
    <path d="M12 11.6 17.2 8.6 15.6 15.8 12 19.8Z" fill="#8b6ff0" />
  </svg>

  <svg
    v-else-if="kind === 'logseq'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#1d2a24" />
    <path d="M8 9 16 9 12 16Z" fill="none" stroke="#9be3a0" stroke-width="1.1" opacity=".65" />
    <circle cx="8" cy="9" r="2.6" fill="#9be3a0" />
    <circle cx="16" cy="9" r="2.6" fill="#7ed689" />
    <circle cx="12" cy="16" r="2.6" fill="#b7efa6" />
  </svg>

  <svg
    v-else-if="kind === 'vscode'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#161b22" />
    <path
      d="M17.6 4.6 20.6 6.3v11.4l-3 1.7-7.4-6.1-4.2 3.3-1.8-1.1 4.4-3.4-4.4-3.4 1.8-1.1 4.2 3.3Z"
      fill="#3aa0e8"
    />
    <path d="M17.6 8.2v7.6l-4.6-3.8Z" fill="#161b22" opacity=".35" />
  </svg>

  <svg
    v-else-if="kind === 'notion'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#f5f5f2" />
    <rect
      x="0.5"
      y="0.5"
      width="23"
      height="23"
      rx="5"
      fill="none"
      stroke="#111"
      stroke-opacity=".18"
    />
    <text
      x="12"
      y="17"
      text-anchor="middle"
      font-family="Georgia, 'Times New Roman', serif"
      font-size="14"
      font-weight="700"
      fill="#111"
    >
      N
    </text>
  </svg>

  <svg
    v-else-if="kind === 'yuque'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="5.5" fill="#00b96b" />
    <path
      d="M6.2 14.8c1.4-4.2 4-6.4 7.2-7.4-1 2.2-1 4.4 0 6.2-1.8.6-4.2 1.2-7.2 1.2Zm4.6 3.2c1.2-1.4 2.4-2.8 3.2-4.4 1 1.2 1.6 2.6 1.8 4.4Z"
      fill="#fff"
    />
  </svg>
</template>
