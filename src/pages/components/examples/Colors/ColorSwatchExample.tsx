import { ColorSwatch } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ColorSwatchExample() {
  return (
    <PlaygroundPreview>
      <ColorSwatch size="lg" shape="circle" color="#3978BF" colorName="Sample blue" />
      <ColorSwatch size="lg" shape="square" color="#3978BF60" colorName="Translucent sample blue" />
    </PlaygroundPreview>
  );
}
