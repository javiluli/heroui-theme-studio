import { ColorSlider } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ColorSliderExample() {
  return (
    <PlaygroundPreview>
      <ColorSlider className="w-full max-w-72" aria-label="Hue" defaultValue="hsb(214, 86%, 71%)" colorSpace="hsb" channel="hue">
        <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
      </ColorSlider>
    </PlaygroundPreview>
  );
}
