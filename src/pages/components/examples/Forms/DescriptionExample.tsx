import { Description, Input, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function DescriptionExample() {
  return (
    <PlaygroundPreview>
      <TextField>
        <Label>Display name</Label><Input placeholder="e.g. North Studio" />
        <Description>This is how your name will appear in the project.</Description>
      </TextField>
    </PlaygroundPreview>
  );
}
