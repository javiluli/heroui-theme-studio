import { Link } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function LinkExample() {
  return (
    <PlaygroundPreview>
      <Link href="#category-navigation">Back to Navigation</Link>
      <Link href="#" isDisabled>Unavailable link</Link>
    </PlaygroundPreview>
  );
}
