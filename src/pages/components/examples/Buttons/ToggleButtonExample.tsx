import { ToggleButton } from "@heroui/react";
import { Bold, Italic } from "lucide-react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ToggleButtonExample() {
  return (
    <PlaygroundPreview>
      <ToggleButton><Bold aria-hidden="true" /> Bold</ToggleButton>
      <ToggleButton variant="ghost"><Italic aria-hidden="true" /> Italic</ToggleButton>
    </PlaygroundPreview>
  );
}
