import { Label, TextArea, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function TextAreaExample() {
  return (
    <PlaygroundPreview>
      {(["primary", "secondary"] as const).map((variant) => (
        <TextField key={variant}>
          <Label>Notes ({variant})</Label><TextArea variant={variant} rows={3} placeholder="Write a note" />
        </TextField>
      ))}
    </PlaygroundPreview>
  );
}
