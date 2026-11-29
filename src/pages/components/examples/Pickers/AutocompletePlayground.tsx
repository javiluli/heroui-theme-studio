import { useState } from "react";
import { Autocomplete, Label, ListBox, SearchField } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSwitch } from "../../components/ControlSwitch";
import { OPTIONS, VARIANTS, type Variant } from "./pickerOptions";

export function AutocompletePlayground() {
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
        <Autocomplete
          variant={variant}
          isDisabled={disabled}
          placeholder="Select a discipline"
        >
          <Label>Discipline</Label>
          <Autocomplete.Trigger>
            <Autocomplete.Value />
            <Autocomplete.ClearButton />
            <Autocomplete.Indicator />
          </Autocomplete.Trigger>
          <Autocomplete.Popover>
            <Autocomplete.Filter>
              <SearchField aria-label="Search disciplines">
                <SearchField.Group>
                  <SearchField.SearchIcon />
                  <SearchField.Input placeholder="Filtrar..." />
                </SearchField.Group>
              </SearchField>
              <ListBox items={OPTIONS}>
                {(option) => (
                  <ListBox.Item id={option.id} textValue={option.label}>
                    {option.label}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                )}
              </ListBox>
            </Autocomplete.Filter>
          </Autocomplete.Popover>
        </Autocomplete>
      </PlaygroundPreview>
    </>
  );
}
