import { Typography } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function TypographyExample() {
  return (
    <PlaygroundPreview>
      <div className="space-y-2">
        <Typography type="h3">North Studio theme</Typography>
        <Typography type="body" color="muted">Preview the current font and foreground colors.</Typography>
        <Typography type="code">--font-sans</Typography>
      </div>
    </PlaygroundPreview>
  );
}
