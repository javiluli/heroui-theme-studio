import { useState } from "react";
import { Disclosure, DisclosureGroup } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function DisclosureGroupPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [multiple, setMultiple] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch
          label="Disabled"
          value={disabled}
          onChange={setDisabled}
        />
        <ControlSwitch
          label="Allow multiple"
          value={multiple}
          onChange={setMultiple}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <DisclosureGroup
          isDisabled={disabled}
          allowsMultipleExpanded={multiple}
          defaultExpandedKeys={["first"]}
        >
          <Disclosure id="first">
            <Disclosure.Heading>
              <Disclosure.Trigger>
                Getting started
                <Disclosure.Indicator />
              </Disclosure.Trigger>
            </Disclosure.Heading>
            <Disclosure.Content>
              Edit the global tokens to see how this disclosure changes.
            </Disclosure.Content>
          </Disclosure>
          <Disclosure id="second">
            <Disclosure.Heading>
              <Disclosure.Trigger>
                Customize colors
                <Disclosure.Indicator />
              </Disclosure.Trigger>
            </Disclosure.Heading>
            <Disclosure.Content>
              Backgrounds and text use the same theme tokens.
            </Disclosure.Content>
          </Disclosure>
        </DisclosureGroup>
      </PlaygroundPreview>
    </>
  );
}
