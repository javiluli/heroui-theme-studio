import { useState } from "react";
import { Avatar, Badge } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSegment } from "../../components/ControlSegment";
import { CHIP_COLORS, SIZES, type ChipColor, type Size } from "../../options";

export function AvatarPlayground() {
  const [size, setSize] = useState<Size>("md");
  const [color, setColor] = useState<ChipColor>("accent");
  const [variant, setVariant] = useState<"default" | "soft">("default");
  return (
    <>
      <PlaygroundControls>
        <ControlSegment
          label="Size"
          value={size}
          options={SIZES}
          onChange={setSize}
        />
        <ControlSelect
          label="Color"
          value={color}
          options={CHIP_COLORS}
          onChange={setColor}
        />
        <ControlSelect label="Variant" value={variant} onChange={setVariant}
          options={[{ key: "default", label: "Default" }, { key: "soft", label: "Soft" }]} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Avatar size={size} color={color} variant={variant}>
          <Avatar.Fallback>AG</Avatar.Fallback>
        </Avatar>
        <Avatar size={size} color={color} variant={variant}>
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
        <Badge.Anchor>
          <Avatar size={size} color={color} variant={variant}>
            <Avatar.Fallback>LM</Avatar.Fallback>
          </Avatar>
          <Badge color="danger">5</Badge>
        </Badge.Anchor>

      </PlaygroundPreview>
    </>
  );
}
