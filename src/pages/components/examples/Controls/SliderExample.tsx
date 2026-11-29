import { Label, Slider } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function SliderExample() {
  return (
    <PlaygroundPreview>
      <Slider className="w-full max-w-72" defaultValue={45}>
        <Label>Volume</Label><Slider.Output />
        <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
      </Slider>
    </PlaygroundPreview>
  );
}
