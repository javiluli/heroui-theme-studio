import { InputGroup, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function InputGroupExample() {
  return (
    <PlaygroundPreview>
      {(["primary", "secondary"] as const).map((variant) => (
        <TextField key={variant} defaultValue="12">
          <Label>Price ({variant})</Label>
          <InputGroup variant={variant}>
            <InputGroup.Prefix>€</InputGroup.Prefix><InputGroup.Input type="number" />
          </InputGroup>
        </TextField>
      ))}
    </PlaygroundPreview>
  );
}
