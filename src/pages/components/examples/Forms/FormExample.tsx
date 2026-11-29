import { useState } from "react";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function FormExample() {
  const [result, setResult] = useState("");
  return (
    <PlaygroundPreview>
      <Form onSubmit={(event) => {
        event.preventDefault();
        const name = new FormData(event.currentTarget).get("name");
        setResult(`Submitted name: ${name}`);
      }}>
        <TextField name="name" isRequired>
          <Label>Name</Label><Input placeholder="Sample name" /><FieldError />
        </TextField>
        <Button type="submit">Submit example</Button>
        <output>{result}</output>
      </Form>
    </PlaygroundPreview>
  );
}
