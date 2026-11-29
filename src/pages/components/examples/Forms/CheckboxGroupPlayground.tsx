import { useState } from "react";
import { Checkbox, CheckboxGroup, Description, Label } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function CheckboxGroupPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [selected, setSelected] = useState<string[]>(["web"]);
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
        <CheckboxGroup
          value={selected}
          onChange={setSelected}
          isDisabled={disabled}
        >
          <Label>Platforms</Label>
          <Checkbox value="web">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Web
            </Checkbox.Content>
          </Checkbox>
          <Checkbox value="mobile">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Mobile
            </Checkbox.Content>
          </Checkbox>
          <Checkbox value="desktop">
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Desktop
            </Checkbox.Content>
          </Checkbox>
          <Description>
            Seleccionadas: {selected.join(", ") || "ninguna"}
          </Description>
        </CheckboxGroup>
      </PlaygroundPreview>
    </>
  );
}
