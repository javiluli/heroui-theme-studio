import { Button, Popover } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function PopoverExample() {
  return (
    <PlaygroundPreview>
      <Popover>
        <Button variant="secondary">View details</Button>
        <Popover.Content>
          <Popover.Dialog><Popover.Heading>Details</Popover.Heading><p>This overlay uses the active theme.</p></Popover.Dialog>
        </Popover.Content>
      </Popover>
    </PlaygroundPreview>
  );
}
