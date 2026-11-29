import { useState } from "react";
import { FieldError, Input, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function FieldErrorExample() {
  const [code, setCode] = useState("AB");
  return (
    <PlaygroundPreview>
      <TextField isInvalid={code.length < 3} value={code} onChange={setCode}>
        <Label>Project code</Label><Input />
        <FieldError>The code must be at least three characters long.</FieldError>
      </TextField>
    </PlaygroundPreview>
  );
}
