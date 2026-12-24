<script setup lang="ts">
import { useId } from "vue";

// 与 design/icons/talc.svg 同一份无背景九切面滑石晶体几何。
// 用 useId() 给 clipPath 加实例前缀，避免同页多个内联 SVG 共享 id 时互相干扰。
withDefaults(defineProps<{ size?: number }>(), { size: 28 });
const uid = `talc-crystal-${useId()}`;
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    class="talc-brand-mark"
  >
    <defs>
      <clipPath :id="`${uid}-stone`">
        <path
          d="M3.183 12.998Q2.5 12.2 2.942 11.248L4.763 7.326Q5.1 6.6 5.725 6.1L8.936 3.531Q9.6 3 10.442 2.884L14.558 2.316Q15.4 2.2 16.122 2.648L20.435 5.325Q21.2 5.8 21.226 6.7L21.372 11.65Q21.4 12.6 20.873 13.39L17.499 18.451Q17 19.2 16.137 19.454L11.159 20.918Q10.2 21.2 9.55 20.44Z"
        />
      </clipPath>
    </defs>

    <g :clip-path="`url(#${uid}-stone)`">
      <rect x="0" y="0" width="24" height="24" fill="#9db6a2" />
      <path d="M2.5 12.2 5.1 6.6 9.6 3 11.8 8.6Z" fill="#f4faf2" />
      <path d="M9.6 3 15.4 2.2 21.2 5.8 15.6 12.8 11.8 8.6Z" fill="#d5e7d3" />
      <path d="M21.2 5.8 21.4 12.6 17 19.2 15.6 12.8Z" fill="#9fb9a5" />
      <path d="M2.5 12.2 11.8 8.6 9.2 13.8Z" fill="#d6e7d4" />
      <path d="M11.8 8.6 9.2 13.8 15.6 12.8Z" fill="#b0c8b3" />
      <path d="M2.5 12.2 9.2 13.8 10.2 21.2Z" fill="#9cb5a2" />
      <path d="M9.2 13.8 15.6 12.8 17 19.2 10.2 21.2Z" fill="#7e9887" />

      <path
        d="M2.5 12.2 11.8 8.6 9.6 3"
        stroke="#ffffff"
        stroke-opacity="0.5"
        stroke-width="0.22"
        fill="none"
      />
      <path
        d="M11.8 8.6 9.2 13.8 15.6 12.8 11.8 8.6"
        stroke="#ffffff"
        stroke-opacity="0.2"
        stroke-width="0.18"
        fill="none"
      />
    </g>
  </svg>
</template>
