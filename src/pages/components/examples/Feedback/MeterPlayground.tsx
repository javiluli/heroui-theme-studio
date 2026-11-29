import { useState } from "react";
import { Label, Meter } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSegment } from "../../components/ControlSegment";
import { CHIP_COLORS, SIZES, type ChipColor, type Size } from "../../options";

export function MeterPlayground() {
  const [color, setColor] = useState<ChipColor>("accent");
  const [size, setSize] = useState<Size>("md");
  const [value, setValue] = useState(68);
  return (
    <>
      <PlaygroundControls>
        <ControlSelect label="Color" value={color} options={CHIP_COLORS} onChange={setColor} />
        <ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Meter value={value} color={color} size={size}>
            <Label>Storage used</Label>
            <Meter.Output />
            <Meter.Track><Meter.Fill /></Meter.Track>
          </Meter>
          <input type="range" min={0} max={100} value={value}
            onChange={(event) => setValue(Number(event.target.value))} aria-label="Adjust meter value" />
        </div>
      </PlaygroundPreview>
    </>
  );
}
