<script setup lang="ts">
// 内联 Font Awesome 风格实心图标（currentColor 着色），用于模式卡片与要点列表。
withDefaults(defineProps<{ kind: string; size?: number }>(), { size: 16 });
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    class="talc-ui-icon"
  >
    <path
      v-if="kind === 'blog'"
      d="M20.7 3.3a1 1 0 0 0-1.4 0l-9.6 9.6-2.1 5.7 5.7-2.1 9.6-9.6a1 1 0 0 0 0-1.4l-2.2-2.2ZM5.2 18.8l1.1-3 1.9 1.9-3 1.1Z"
    />
    <template v-else-if="kind === 'notes'">
      <circle cx="18" cy="5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="19" r="2.6" />
      <path d="M8.4 10.7 15.6 6.3l1 1.7-7.2 4.4-1-1.7Zm0 2.6 1-1.7 7.2 4.4-1 1.7-7.2-4.4Z" />
    </template>
    <path
      v-else-if="kind === 'simple'"
      d="M21 3c-6 0-11 4-13 10l-2 1 1 3 3-1 1 2 2-3c6-2 8-6 8-12Zm-4.2 4.2-6 6-1.6-1.6 6-6 1.6 1.6Z"
    />
    <path
      v-else-if="kind === 'layers'"
      d="m12 3 9 4.5-9 4.5-9-4.5L12 3Zm0 9.8 7.2-3.6 1.8.9-9 4.5-9-4.5 1.8-.9L12 12.8Zm0 4 7.2-3.6 1.8.9-9 4.5-9-4.5 1.8-.9L12 16.8Z"
    />
    <path
      v-else-if="kind === 'check'"
      d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.7 7.7-5.6 5.6a1 1 0 0 1-1.4 0L7.3 13l1.4-1.4 1.7 1.7 4.9-4.9 1.4 1.3Z"
    />
    <path
      v-else-if="kind === 'server'"
      d="M4 4h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm0 10h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Zm3 1.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm0-10a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM9 6.2h8v1.6H9V6.2Zm0 10h8v1.6H9v-1.6Z"
    />
    <path
      v-else-if="kind === 'graph'"
      d="M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-6v2h3a1 1 0 0 1 1 1v3h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1v-2h-7v2h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1v-3a1 1 0 0 1 1-1h3V10H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
    />
    <path
      v-else-if="kind === 'link'"
      d="M10.6 13.4a1 1 0 0 1 0-1.4l1.4-1.4a1 1 0 0 1 1.4 1.4l-1.4 1.4a1 1 0 0 1-1.4 0ZM8.5 15.5a4 4 0 0 1 0-5.7l2.1-2.1 1.4 1.4-2.1 2.1a2 2 0 0 0 0 2.9 2 2 0 0 0 2.9 0l2.1-2.1 1.4 1.4-2.1 2.1a4 4 0 0 1-5.7 0Zm7-7a4 4 0 0 1 0 5.7l-2.1 2.1-1.4-1.4 2.1-2.1a2 2 0 0 0 0-2.9 2 2 0 0 0-2.9 0l-2.1 2.1-1.4-1.4 2.1-2.1a4 4 0 0 1 5.7 0Z"
    />
    <path
      v-else-if="kind === 'search'"
      d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"
    />
    <path
      v-else-if="kind === 'file'"
      d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm7 2v4h4l-4-4ZM8 12v2h8v-2H8Zm0 4v2h6v-2H8Z"
    />
    <path v-else-if="kind === 'bolt'" d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    <path
      v-else-if="kind === 'download'"
      d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4L11 12.2V3ZM4 18h16v2H4v-2Z"
    />
    <path
      v-else-if="kind === 'book'"
      d="M4 4a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2V4Zm2 0v12h11V4H6Zm2 2h7v2H8V6Zm0 4h7v2H8v-2Z"
    />
    <path v-else d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v6h-2V7Zm0 8h2v2h-2v-2Z" />
  </svg>
</template>
