import { Input, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function LabelExample() {
  return (
    <PlaygroundPreview>
      <TextField isRequired>
        <Label>Team name</Label><Input placeholder="e.g. Design" />
      </TextField>
    </PlaygroundPreview>
  );
}
