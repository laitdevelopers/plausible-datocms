import {
  connect,
  MainNavigationTabsCtx,
  RenderPageCtx,
} from "datocms-plugin-sdk";
import "datocms-react-ui/styles.css";
import ConfigScreen from "./entrypoints/ConfigScreen";
import { render } from "./utils/render";
import PlausibleAnalyticsPage from "./page/PlausibleAnalyticsPage";

connect({
  renderConfigScreen(ctx) {
    return render(<ConfigScreen ctx={ctx} />);
  },
  mainNavigationTabs(ctx: MainNavigationTabsCtx) {
    return [
      {
        label: "Plausible Analytics",
        icon: "analytics",
        pointsTo: {
          pageId: "plausible-analytics",
        },
      },
    ];
  },
  renderPage(pageId, ctx: RenderPageCtx) {
    switch (pageId) {
      case "plausible-analytics":
        return render(<PlausibleAnalyticsPage ctx={ctx} />);
    }
  },
});
