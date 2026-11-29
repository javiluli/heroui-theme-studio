import { useState } from "react";
import { ComboBox, Input, Label, ListBox } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSwitch } from "../../components/ControlSwitch";
import { OPTIONS, VARIANTS, type Variant } from "./pickerOptions";

export function ComboBoxPlayground() {
  const [variant, setVariant] = useState<Variant>("secondary");
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSelect
          label="Variant"
          value={variant}
          options={VARIANTS}
          onChange={setVariant}
        />
        <ControlSwitch
          label="Disabled"
          value={disabled}
          onChange={setDisabled}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <ComboBox variant={variant} isDisabled={disabled}>
          <Label>Specialty</Label>
          <ComboBox.InputGroup>
            <Input placeholder="Search or type" />
            <ComboBox.Trigger />
          </ComboBox.InputGroup>
          <ComboBox.Popover>
            <ListBox items={OPTIONS}>
              {(item) => (
                <ListBox.Item id={item.id} textValue={item.label}>
                  {item.label}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              )}
            </ListBox>
          </ComboBox.Popover>
        </ComboBox>
      </PlaygroundPreview>
    </>
  );
}
