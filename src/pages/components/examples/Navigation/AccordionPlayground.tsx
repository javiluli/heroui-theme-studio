import { useState } from "react";
import { Accordion } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";

export function AccordionPlayground() {
  const [variant, setVariant] = useState<"surface" | "default">("surface");
  return (
    <>
      <PlaygroundControls>
        <ControlSelect
          label="Variant"
          value={variant}
          options={
            [
              { key: "surface", label: "Surface" },
              { key: "default", label: "Default" },
            ] as const
          }
          onChange={setVariant}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Accordion variant={variant} defaultExpandedKeys={["a"]}>
          <Accordion.Item id="a">
            <Accordion.Heading>
              <Accordion.Trigger>
                How is the theme customized?
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body>
                HeroUI v3 CSS variables are applied to the document root.
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item id="b">
            <Accordion.Heading>
              <Accordion.Trigger>
                Does it work in dark mode?
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body>
                Yes. Light and dark modes each have their own variables.
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </PlaygroundPreview>
    </>
  );
}
