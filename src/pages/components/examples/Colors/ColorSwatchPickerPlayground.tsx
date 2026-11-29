import { useState } from "react";
import { ColorSwatchPicker } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";

export function ColorSwatchPickerPlayground() {
  const [color, setColor] = useState("#8B5CF6");
  const [shape, setShape] = useState<"circle" | "square">("circle");
  const [layout, setLayout] = useState<"grid" | "stack">("grid");
  const colors = ["#8B5CF6", "#F43F5E", "#06B6D4", "#22C55E", "#F59E0B"];
  return (
    <>
      <PlaygroundControls>
        <ControlSelect label="Shape" value={shape} onChange={setShape}
          options={[{ key: "circle", label: "Circle" }, { key: "square", label: "Square" }]} />
        <ControlSelect label="Layout" value={layout} onChange={setLayout}
          options={[{ key: "grid", label: "Grid" }, { key: "stack", label: "Vertical" }]} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <ColorSwatchPicker aria-label="Sample palette" variant={shape} layout={layout}
          value={color}
          onChange={(value) => setColor(value.toString("hex").toUpperCase())}
        >
          {colors.map((hex) => (
            <ColorSwatchPicker.Item key={hex} color={hex}>
              <ColorSwatchPicker.Swatch />
              <ColorSwatchPicker.Indicator />
            </ColorSwatchPicker.Item>
          ))}
        </ColorSwatchPicker>
        <span className="text-xs text-muted">Color de ejemplo: {color}</span>
      </PlaygroundPreview>
    </>
  );
}
