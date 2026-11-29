import { Skeleton } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function SkeletonExample() {
  return (
    <PlaygroundPreview>
      <Skeleton animationType="pulse"><span className="block h-8 w-40" /></Skeleton>
      <Skeleton animationType="shimmer"><span className="block h-8 w-40" /></Skeleton>
    </PlaygroundPreview>
  );
}
