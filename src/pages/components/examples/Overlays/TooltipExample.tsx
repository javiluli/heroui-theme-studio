import { Button, Tooltip } from "@heroui/react";
import { Info } from "lucide-react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function TooltipExample() {
  return (
    <PlaygroundPreview>
      <Tooltip>
        <Button variant="secondary"><Info aria-hidden="true" /> More information</Button>
        <Tooltip.Content>Project information</Tooltip.Content>
      </Tooltip>
    </PlaygroundPreview>
  );
}
