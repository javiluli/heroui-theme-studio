import { Kbd } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function KbdExample() {
  return <PlaygroundPreview><Kbd>Ctrl</Kbd><span>+</span><Kbd variant="light">K</Kbd></PlaygroundPreview>;
}
