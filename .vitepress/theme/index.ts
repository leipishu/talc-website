import type { App } from "vue";
import DefaultTheme from "vitepress/theme";
import BrandMark from "./components/BrandMark.vue";
import BrandWordmark from "./components/BrandWordmark.vue";
import DemoEmbed from "./components/DemoEmbed.vue";
import HomePage from "./components/HomePage.vue";
import DownloadView from "./components/DownloadView.vue";
import ChangelogView from "./components/ChangelogView.vue";
import TalcBlank from "./layouts/TalcBlank.vue";
import TalcDoc from "./layouts/TalcDoc.vue";
import TalcWide from "./layouts/TalcWide.vue";
import Layout from "./Layout.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }: { app: App }) {
    app.component("talc-blank", TalcBlank);
    app.component("talc-doc", TalcDoc);
    app.component("talc-wide", TalcWide);
    app.component("BrandMark", BrandMark);
    app.component("BrandWordmark", BrandWordmark);
    app.component("DemoEmbed", DemoEmbed);
    app.component("HomePage", HomePage);
    app.component("DownloadView", DownloadView);
    app.component("ChangelogView", ChangelogView);
  },
};
