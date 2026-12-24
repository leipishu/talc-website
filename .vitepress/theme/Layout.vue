<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import BrandWordmark from "./components/BrandWordmark.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>

<template>
  <DefaultTheme.Layout>
    <!-- 标题栏：保留晶体图标，把文字站名换成官方花体字滑石字标 -->
    <template #nav-bar-title-after>
      <BrandWordmark :height="24" class="talc-nav-wordmark" />
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </DefaultTheme.Layout>
</template>
