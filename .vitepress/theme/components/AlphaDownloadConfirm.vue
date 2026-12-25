<script setup lang="ts">
import { onBeforeUnmount, watch } from "vue";

const props = defineProps<{
  open: boolean;
  isEn: boolean;
  fileName: string;
  hasBeta: boolean;
  hasStable: boolean;
}>();

const emit = defineEmits<{
  close: [];
  confirm: [];
  switchChannel: [channel: "beta" | "stable"];
}>();

function onKeydown(event: KeyboardEvent): void {
  if (event.key === "Escape" && props.open) emit("close");
}

watch(
  () => props.open,
  (open) => {
    if (typeof document === "undefined") return;
    if (open) {
      document.addEventListener("keydown", onKeydown);
      document.documentElement.style.overflow = "hidden";
    } else {
      document.removeEventListener("keydown", onKeydown);
      document.documentElement.style.overflow = "";
    }
  },
);

onBeforeUnmount(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("keydown", onKeydown);
    document.documentElement.style.overflow = "";
  }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="alpha-dialog-fade">
      <div v-if="open" class="alpha-dialog-backdrop" @click.self="emit('close')">
        <div
          class="alpha-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="alpha-dialog-title"
          :aria-label="isEn ? 'Alpha download confirmation' : 'Alpha 版本下载确认'"
        >
          <div class="alpha-dialog__head">
            <span class="alpha-dialog__badge">Alpha</span>
            <h2 id="alpha-dialog-title" class="alpha-dialog__title">
              {{ isEn ? "Confirm Alpha download" : "确认下载 Alpha 版本" }}
            </h2>
          </div>

          <p class="alpha-dialog__warning">
            {{
              isEn
                ? "This is a development build and may contain many bugs or unfinished features. We strongly recommend downloading a beta build for newer features or a release build for a stable experience."
                : "此版本为开发版本，可能会有较多bug或未完成功能，强烈建议下载beta版获得相对新一点的功能或release版本获得稳定体验。"
            }}
          </p>

          <p class="alpha-dialog__file" :title="fileName">{{ fileName }}</p>

          <div v-if="hasBeta || hasStable" class="alpha-dialog__switch">
            <span>{{ isEn ? "Or switch to:" : "或者改用：" }}</span>
            <button
              v-if="hasBeta"
              type="button"
              class="alpha-dialog__switch-btn"
              @click="emit('switchChannel', 'beta')"
            >
              {{ isEn ? "Download Beta" : "下载 Beta 版" }}
            </button>
            <button
              v-if="hasStable"
              type="button"
              class="alpha-dialog__switch-btn"
              @click="emit('switchChannel', 'stable')"
            >
              {{ isEn ? "Download Release" : "下载正式版（Release）" }}
            </button>
          </div>

          <div class="alpha-dialog__actions">
            <button
              type="button"
              class="talc-download-btn talc-download-btn--ghost"
              @click="emit('close')"
            >
              {{ isEn ? "Cancel" : "取消" }}
            </button>
            <button type="button" class="alpha-dialog__confirm" @click="emit('confirm')">
              {{ isEn ? "Confirm download Alpha" : "确认下载 Alpha" }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.alpha-dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 15, 17, 0.58);
}
.alpha-dialog {
  width: 100%;
  max-width: 500px;
  padding: 28px 28px 24px;
  border-radius: 14px;
  border: 1px solid rgba(217, 161, 90, 0.45);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 24px 56px -20px rgba(0, 0, 0, 0.45);
}
.alpha-dialog__head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.alpha-dialog__badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #a8620f;
  background: rgba(217, 161, 90, 0.16);
  border: 1px solid rgba(217, 161, 90, 0.4);
}
.alpha-dialog__title {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.alpha-dialog__warning {
  margin: 0;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid rgba(217, 161, 90, 0.28);
  background: rgba(217, 161, 90, 0.09);
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.85;
}
.alpha-dialog__file {
  margin: 14px 0 0;
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 12px;
  color: var(--vp-c-text-3);
  word-break: break-all;
}
.alpha-dialog__switch {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
.alpha-dialog__switch-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12.5px;
  cursor: pointer;
}
.alpha-dialog__switch-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.alpha-dialog__actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
}
.alpha-dialog__confirm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: 8px;
  background: #a8620f;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.alpha-dialog__confirm:hover {
  background: #8f530c;
}
.alpha-dialog-fade-enter-active,
.alpha-dialog-fade-leave-active {
  transition: opacity 160ms ease;
}
.alpha-dialog-fade-enter-from,
.alpha-dialog-fade-leave-to {
  opacity: 0;
}
</style>
