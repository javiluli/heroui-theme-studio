import { useState } from "react";
import { ScrollShadow } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function ScrollShadowPlayground() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch
          label="Enable shadow"
          value={enabled}
          onChange={setEnabled}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <div className="w-full">
          <ScrollShadow className="h-48" isEnabled={enabled} orientation="vertical">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="border-b border-separator px-3 py-2 text-xs text-muted"
              >
                Item #{i + 1} · componente en scroll
              </div>
            ))}
          </ScrollShadow>
        </div>
      </PlaygroundPreview>
    </>
  );
}
