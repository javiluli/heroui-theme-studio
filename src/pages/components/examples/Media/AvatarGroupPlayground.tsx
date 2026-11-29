import { useState } from "react";
import { Avatar, AvatarGroup } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSegment } from "../../components/ControlSegment";
import { ControlSwitch } from "../../components/ControlSwitch";
import { SIZES, type Size } from "../../options";

export function AvatarGroupPlayground() {
  const [size, setSize] = useState<Size>("md");
  const [grid, setGrid] = useState(false);

  return (
    <>
      <PlaygroundControls>
        <ControlSegment
          label="Size"
          value={size}
          options={SIZES}
          onChange={setSize}
        />
        <ControlSwitch label="Grid" value={grid} onChange={setGrid} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <AvatarGroup size={size} max={3} isGrid={grid} color="accent">
          {["CR", "LM", "JD", "AP", "MG"].map((name) => (
            <Avatar key={name}>
              <Avatar.Fallback>{name}</Avatar.Fallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </PlaygroundPreview>
    </>
  );
}
