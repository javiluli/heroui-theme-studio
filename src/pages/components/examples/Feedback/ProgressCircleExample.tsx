import { ProgressCircle } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function ProgressCircleExample() {
  return (
    <PlaygroundPreview>
      <ProgressCircle aria-label="Export progress" value={65}>
        <ProgressCircle.Track><ProgressCircle.TrackCircle /><ProgressCircle.FillCircle /></ProgressCircle.Track>
      </ProgressCircle>
      <ProgressCircle aria-label="Preparing download" color="success" size="lg" isIndeterminate>
        <ProgressCircle.Track><ProgressCircle.TrackCircle /><ProgressCircle.FillCircle /></ProgressCircle.Track>
      </ProgressCircle>
    </PlaygroundPreview>
  );
}
