import { ColorField, Label } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ColorFieldExample() {
  return (
    <PlaygroundPreview>
      <ColorField defaultValue="#3978BF">
        <Label>Project color</Label>
        <ColorField.Group><ColorField.Input /></ColorField.Group>
      </ColorField>
    </PlaygroundPreview>
  );
}
