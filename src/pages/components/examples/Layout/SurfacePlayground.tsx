import { useState } from "react";
import { Kbd, Separator, Surface, Typography } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";

export function SurfacePlayground() {
  const [variant, setVariant] = useState<"default" | "secondary" | "tertiary" | "transparent">("default");
  return (
    <>
      <PlaygroundControls>
        <ControlSelect label="Variant" value={variant} onChange={setVariant} options={[
          { key: "default", label: "Default" }, { key: "secondary", label: "Secondary" },
          { key: "tertiary", label: "Tertiary" }, { key: "transparent", label: "Transparent" },
        ]} />
      </PlaygroundControls>
      <PlaygroundPreview>
          <Surface variant={variant}>
            <div className="flex flex-col gap-3">
              <Typography type="h4">Sample heading</Typography>
              <Typography type="body">
                Text using the global theme typography.
              </Typography>
              <Separator />
              <div>
                Shortcut <Kbd>⌘</Kbd> <Kbd>K</Kbd>
              </div>
            </div>
          </Surface>
      </PlaygroundPreview>
    </>
  );
}
