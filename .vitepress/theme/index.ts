import type { App } from "vue";
import DefaultTheme from "vitepress/theme";
import BrandMark from "./components/BrandMark.vue";
import DemoEmbed from "./components/DemoEmbed.vue";
import HomePage from "./components/HomePage.vue";
import TalcBlank from "./layouts/TalcBlank.vue";
import TalcDoc from "./layouts/TalcDoc.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    app.component("talc-blank", TalcBlank);
    app.component("talc-doc", TalcDoc);
    app.component("BrandMark", BrandMark);
    app.component("DemoEmbed", DemoEmbed);
    app.component("HomePage", HomePage);
  },
};
