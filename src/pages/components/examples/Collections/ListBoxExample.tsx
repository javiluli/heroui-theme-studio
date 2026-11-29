import { useState } from "react";
import { ListBox } from "@heroui/react";
import { ControlSwitch } from "../../components/ControlSwitch";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";

export function ListBoxExample() {
  const [multiple, setMultiple] = useState(false);
  return (
    <>
      <PlaygroundControls><ControlSwitch label="Multiple selection" value={multiple} onChange={setMultiple} /></PlaygroundControls>
      <PlaygroundPreview>
        <ListBox className="w-full max-w-64" aria-label="Projects" selectionMode={multiple ? "multiple" : "single"} disabledKeys={["archived"]}>
          <ListBox.Item id="design">Design<ListBox.ItemIndicator /></ListBox.Item>
          <ListBox.Item id="docs">Documentation<ListBox.ItemIndicator /></ListBox.Item>
          <ListBox.Item id="archived">Archived</ListBox.Item>
        </ListBox>
      </PlaygroundPreview>
    </>
  );
}
