<script setup lang="ts">
import { useId } from "vue";

// 与 design/icons/talc-app.svg（官方九切面滑石应用图标）同一份矢量几何。
// 用 useId() 给渐变与裁剪路径 ID 加前缀，避免同一页多个内联 SVG 共享 id 时互相覆盖。
withDefaults(defineProps<{ size?: number }>(), { size: 28 });
const uid = `talc-mark-${useId()}`;
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 512 512"
    fill="none"
    aria-hidden="true"
    class="talc-brand-mark"
  >
    <defs>
      <linearGradient :id="`${uid}-bg`" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0" stop-color="#1F2226" />
        <stop offset="1" stop-color="#0A0B0D" />
      </linearGradient>
      <radialGradient :id="`${uid}-glow`" cx="0.32" cy="0.2" r="0.8">
        <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.05" />
        <stop offset="1" stop-color="#FFFFFF" stop-opacity="0" />
      </radialGradient>
      <linearGradient
        :id="`${uid}-f1`"
        gradientUnits="userSpaceOnUse"
        x1="2.5"
        y1="3"
        x2="11.8"
        y2="12.2"
      >
        <stop offset="0" stop-color="#FBFEF9" />
        <stop offset="1" stop-color="#E9F4E7" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f2`"
        gradientUnits="userSpaceOnUse"
        x1="9.6"
        y1="2.2"
        x2="15.4"
        y2="8.6"
      >
        <stop offset="0" stop-color="#EAF5E8" />
        <stop offset="1" stop-color="#D6E8D4" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f3`"
        gradientUnits="userSpaceOnUse"
        x1="11.8"
        y1="2.2"
        x2="21.2"
        y2="12.8"
      >
        <stop offset="0" stop-color="#D2E5D0" />
        <stop offset="1" stop-color="#B8D2BB" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f4`"
        gradientUnits="userSpaceOnUse"
        x1="15.6"
        y1="5.8"
        x2="21.4"
        y2="12.8"
      >
        <stop offset="0" stop-color="#AAC4B0" />
        <stop offset="1" stop-color="#94AF9E" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f5`"
        gradientUnits="userSpaceOnUse"
        x1="15.6"
        y1="12.6"
        x2="21.4"
        y2="19.2"
      >
        <stop offset="0" stop-color="#8FA996" />
        <stop offset="1" stop-color="#7C9685" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f6`"
        gradientUnits="userSpaceOnUse"
        x1="9.2"
        y1="12.8"
        x2="17"
        y2="21.2"
      >
        <stop offset="0" stop-color="#7B9585" />
        <stop offset="1" stop-color="#698372" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f7`"
        gradientUnits="userSpaceOnUse"
        x1="2.5"
        y1="12.2"
        x2="10.2"
        y2="21.2"
      >
        <stop offset="0" stop-color="#9CB5A2" />
        <stop offset="1" stop-color="#88A291" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f8`"
        gradientUnits="userSpaceOnUse"
        x1="2.5"
        y1="8.6"
        x2="11.8"
        y2="13.8"
      >
        <stop offset="0" stop-color="#DAEAD7" />
        <stop offset="1" stop-color="#C2D8C1" />
      </linearGradient>
      <linearGradient
        :id="`${uid}-f9`"
        gradientUnits="userSpaceOnUse"
        x1="9.2"
        y1="8.6"
        x2="15.6"
        y2="13.8"
      >
        <stop offset="0" stop-color="#B6CEB8" />
        <stop offset="1" stop-color="#9EB8A4" />
      </linearGradient>
      <clipPath :id="`${uid}-clip`">
        <path
          d="M3.183 12.998Q2.5 12.2 2.942 11.248L4.763 7.326Q5.1 6.6 5.725 6.1L8.936 3.531Q9.6 3 10.442 2.884L14.558 2.316Q15.4 2.2 16.122 2.648L20.435 5.325Q21.2 5.8 21.226 6.7L21.372 11.65Q21.4 12.6 20.873 13.39L17.499 18.451Q17 19.2 16.137 19.454L11.159 20.918Q10.2 21.2 9.55 20.44Z"
        />
      </clipPath>
    </defs>

    <rect width="512" height="512" rx="112" :fill="`url(#${uid}-bg)`" />
    <rect width="512" height="512" rx="112" :fill="`url(#${uid}-glow)`" />

    <g transform="translate(68.8 72.7) scale(15.6)">
      <g :clip-path="`url(#${uid}-clip)`">
        <rect x="0" y="0" width="24" height="24" fill="#A6BEAA" />
        <path d="M2.5 12.2L5.1 6.6L9.6 3L11.8 8.6Z" :fill="`url(#${uid}-f1)`" />
        <path d="M9.6 3L15.4 2.2L11.8 8.6Z" :fill="`url(#${uid}-f2)`" />
        <path d="M15.4 2.2L21.2 5.8L15.6 12.8L11.8 8.6Z" :fill="`url(#${uid}-f3)`" />
        <path d="M21.2 5.8L21.4 12.6L15.6 12.8Z" :fill="`url(#${uid}-f4)`" />
        <path d="M21.4 12.6L17 19.2L15.6 12.8Z" :fill="`url(#${uid}-f5)`" />
        <path d="M9.2 13.8L15.6 12.8L17 19.2L10.2 21.2Z" :fill="`url(#${uid}-f6)`" />
        <path d="M2.5 12.2L9.2 13.8L10.2 21.2Z" :fill="`url(#${uid}-f7)`" />
        <path d="M2.5 12.2L11.8 8.6L9.2 13.8Z" :fill="`url(#${uid}-f8)`" />
        <path d="M11.8 8.6L9.2 13.8L15.6 12.8Z" :fill="`url(#${uid}-f9)`" />
        <path
          d="M2.5 12.2L11.8 8.6M11.8 8.6L9.6 3"
          stroke="#FFFFFF"
          stroke-opacity="0.45"
          stroke-width="0.17"
          fill="none"
        />
        <path
          d="M11.8 8.6L9.2 13.8M11.8 8.6L15.6 12.8M9.2 13.8L15.6 12.8"
          stroke="#FFFFFF"
          stroke-opacity="0.16"
          stroke-width="0.14"
          fill="none"
        />
        <path
          d="M2.5 12.2L5.1 6.6L9.6 3L15.4 2.2L21.2 5.8"
          stroke="#F9FEF7"
          stroke-opacity="0.42"
          stroke-width="0.24"
          fill="none"
        />
        <path
          d="M21.2 5.8L21.4 12.6L17 19.2L10.2 21.2"
          stroke="#2A4134"
          stroke-opacity="0.4"
          stroke-width="0.24"
          fill="none"
        />
      </g>
    </g>

    <rect
      x="0.5"
      y="0.5"
      width="511"
      height="511"
      rx="111.5"
      fill="none"
      stroke="#FFFFFF"
      stroke-opacity="0.07"
    />
  </svg>
</template>
