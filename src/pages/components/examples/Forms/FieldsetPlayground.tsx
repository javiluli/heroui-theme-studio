import { useState } from "react";
import { Button, Fieldset, Form, InputGroup, Label, TextField } from "@heroui/react";
import { Search } from "lucide-react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function FieldsetPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch
          label="Disabled"
          value={disabled}
          onChange={setDisabled}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <Fieldset disabled={disabled}>
            <Fieldset.Legend>Sample data</Fieldset.Legend>
            <Fieldset.Group>
              <TextField isRequired>
                <Label>Project name</Label>
                <InputGroup variant="secondary">
                  <InputGroup.Prefix>
                    <Search size={16} />
                  </InputGroup.Prefix>
                  <InputGroup.Input
                    placeholder="New project"
                    name="project"
                  />
                  <InputGroup.Suffix>.app</InputGroup.Suffix>
                </InputGroup>
              </TextField>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button type="submit" size="sm" variant="primary">
                Validate example
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
        {submitted && (
          <span className="text-xs text-muted">
            The form was processed locally.
          </span>
        )}
      </PlaygroundPreview>
    </>
  );
}
