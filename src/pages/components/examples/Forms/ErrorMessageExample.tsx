import { useState } from "react";
import { ErrorMessage, Label, Tag, TagGroup } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ErrorMessageExample() {
  const [selected, setSelected] = useState<Iterable<string | number>>([]);
  return (
    <PlaygroundPreview>
      <TagGroup selectionMode="multiple" selectedKeys={selected} onSelectionChange={setSelected}>
        <Label>Topics of interest</Label>
        <TagGroup.List><Tag id="ui">Interface</Tag><Tag id="code">Code</Tag></TagGroup.List>
        {Array.from(selected).length === 0 && <ErrorMessage>Select at least one topic.</ErrorMessage>}
      </TagGroup>
    </PlaygroundPreview>
  );
}
