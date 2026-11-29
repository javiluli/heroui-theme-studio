import { Spinner } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function SpinnerExample() {
  return (
    <PlaygroundPreview>
      <Spinner size="sm" aria-label="Loading example" />
      <Spinner size="md" color="accent" aria-label="Loading example" />
      <Spinner size="lg" color="success" aria-label="Loading example" />
    </PlaygroundPreview>
  );
}
