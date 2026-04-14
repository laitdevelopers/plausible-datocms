import { RenderPageCtx } from "datocms-plugin-sdk";

type PropTypes = {
  ctx: RenderPageCtx;
};

function PlausibleAnalyticsPage({ ctx }: PropTypes) {
  const iframeSrc =
    (ctx.plugin.attributes.parameters.iframeUrl as string) ?? "";

  if (!iframeSrc) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#666" }}>
        No iframe URL configured. Please set one in the plugin settings.
      </div>
    );
  }

  return (
    <iframe
      src={iframeSrc}
      style={{
        width: "100%",
        height: "100vh",
        border: "none",
        display: "block ",
      }}
      title="Plausible Analytics"
      sandbox="allow-scripts allow-same-origin allow-forms"
    />
  );
}

export default PlausibleAnalyticsPage;
