import { Button, ToggleButton, Toolbar } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ToolbarExample() {
  return (
    <PlaygroundPreview>
      <Toolbar aria-label="Project tools">
        <ToggleButton>Pin</ToggleButton><Button variant="secondary">Save</Button>
      </Toolbar>
    </PlaygroundPreview>
  );
}
