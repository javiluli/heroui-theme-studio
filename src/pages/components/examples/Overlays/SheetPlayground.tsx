import { useState } from "react";
import { Button, Sheet } from "@heroui/react";
import { PanelBottom } from "lucide-react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";

export function SheetPlayground() {
  const [placement, setPlacement] = useState<"bottom" | "right" | "top" | "left">("bottom");
  return (
    <>
      <PlaygroundControls>
        <ControlSelect
          label="Placement"
          value={placement}
          options={
            [
              { key: "bottom", label: "Bottom" },
              { key: "right", label: "Right" },
              { key: "top", label: "Top" },
              { key: "left", label: "Left" },
            ] as const
          }
          onChange={setPlacement}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Sheet placement={placement}>
          <Sheet.Trigger>
            <Button variant="secondary">
              <PanelBottom size={16} /> Open sheet
            </Button>
          </Sheet.Trigger>
          <Sheet.Backdrop>
            <Sheet.Content>
              <Sheet.Dialog>
                <Sheet.Handle />
                <Sheet.CloseTrigger />
                <Sheet.Header>
                  <Sheet.Heading>Sheet preview</Sheet.Heading>
                </Sheet.Header>
                <Sheet.Body>
                  <p>A HeroUI sheet that uses the editor colors.</p>
                </Sheet.Body>
                <Sheet.Footer>
                  <Sheet.Close>
                    <Button variant="primary">Got it</Button>
                  </Sheet.Close>
                </Sheet.Footer>
              </Sheet.Dialog>
            </Sheet.Content>
          </Sheet.Backdrop>
        </Sheet>
      </PlaygroundPreview>
    </>
  );
}
