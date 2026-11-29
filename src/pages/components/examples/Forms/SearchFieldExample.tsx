import { Label, SearchField } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function SearchFieldExample() {
  return (
    <PlaygroundPreview>
      <SearchField>
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon /><SearchField.Input placeholder="Project name" /><SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    </PlaygroundPreview>
  );
}
