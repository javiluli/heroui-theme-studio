import { Description, Input, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function TextFieldExample() {
  return (
    <PlaygroundPreview>
      <TextField isRequired>
        <Label>Username</Label><Input placeholder="e.g. alex" />
        <Description>Use at least three characters.</Description>
      </TextField>
      <TextField isDisabled defaultValue="admin">
        <Label>Reserved username</Label><Input />
      </TextField>
    </PlaygroundPreview>
  );
}
