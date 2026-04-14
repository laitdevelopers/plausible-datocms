import { useState } from 'react';
import type { RenderConfigScreenCtx } from 'datocms-plugin-sdk';
import { Canvas, TextField, Button, Form } from 'datocms-react-ui';

type Props = {
  ctx: RenderConfigScreenCtx;
};

export default function ConfigScreen({ ctx }: Props) {
  const [iframeUrl, setIframeUrl] = useState<string>(
    (ctx.plugin.attributes.parameters.iframeUrl as string) ?? ''
  );
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await ctx.updatePluginParameters({ ...ctx.plugin.attributes.parameters, iframeUrl });
    ctx.notice('Settings saved!');
    setSaving(false);
  }

  return (
    <Canvas ctx={ctx}>
      <Form>
        <TextField
          id="iframeUrl"
          name="iframeUrl"
          label="Plausible iframe URL"
          hint="The embed URL from your Plausible shared dashboard (e.g. https://plausible.io/share/example.com?auth=...&embed=true)"
          value={iframeUrl}
          onChange={(newValue) => setIframeUrl(newValue)}
        />
        <Button
          onClick={handleSave}
          buttonType="primary"
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save settings'}
        </Button>
      </Form>
    </Canvas>
  );
}
