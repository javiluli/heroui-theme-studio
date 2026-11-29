import { ColorArea } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ColorAreaExample() {
  return (
    <PlaygroundPreview>
      <ColorArea aria-label="Saturation and brightness" defaultValue="hsb(214, 86%, 71%)"
        colorSpace="hsb" xChannel="saturation" yChannel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
    </PlaygroundPreview>
  );
}
