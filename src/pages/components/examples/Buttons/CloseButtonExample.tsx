import { CloseButton } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function CloseButtonExample() {
  return (
    <PlaygroundPreview>
      <CloseButton aria-label="Close sample notification" />
      <CloseButton aria-label="Close disabled notification" isDisabled />
    </PlaygroundPreview>
  );
}
