import { useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { Bold, Italic, Underline } from "lucide-react";
import { ControlSwitch } from "../../components/ControlSwitch";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";

export function ToggleButtonGroupExample() {
  const [multiple, setMultiple] = useState(false);
  return (
    <>
      <PlaygroundControls><ControlSwitch label="Multiple selection" value={multiple} onChange={setMultiple} /></PlaygroundControls>
      <PlaygroundPreview>
        <ToggleButtonGroup aria-label="Text formatting" selectionMode={multiple ? "multiple" : "single"} defaultSelectedKeys={["bold"]}>
          <ToggleButton id="bold" aria-label="Bold" isIconOnly><Bold /></ToggleButton>
          <ToggleButton id="italic" aria-label="Italic" isIconOnly><Italic /></ToggleButton>
          <ToggleButton id="underline" aria-label="Underline" isIconOnly><Underline /></ToggleButton>
        </ToggleButtonGroup>
      </PlaygroundPreview>
    </>
  );
}
