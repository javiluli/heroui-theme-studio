import { useState } from "react";
import { Breadcrumbs } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function BreadcrumbsPlayground() {
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch label="Disabled" value={disabled} onChange={setDisabled} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Breadcrumbs isDisabled={disabled}>
          <Breadcrumbs.Item href="#example-breadcrumbs">Home</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#example-breadcrumbs">Projects</Breadcrumbs.Item>
          <Breadcrumbs.Item>Design</Breadcrumbs.Item>
        </Breadcrumbs>
      </PlaygroundPreview>
    </>
  );
}
