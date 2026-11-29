import { Separator } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function SeparatorExample() {
  return (
    <PlaygroundPreview>
      <div className="grid w-full gap-2">
        <span>Details</span><Separator /><span>Activity</span>
      </div>
    </PlaygroundPreview>
  );
}
