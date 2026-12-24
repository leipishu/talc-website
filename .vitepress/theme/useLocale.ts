import { computed } from "vue";
import { useData, withBase } from "vitepress";

/** 站点中英文双语言辅助：英文页面位于 `/en/` 前缀下。 */
export function useLocale() {
  const { lang } = useData();
  const isEn = computed(() => lang.value.toLowerCase().startsWith("en"));
  const path = (target: string) => {
    if (!isEn.value) return withBase(target);
    return withBase(target === "/" ? "/en/" : `/en${target}`);
  };
  return { isEn, path };
}
