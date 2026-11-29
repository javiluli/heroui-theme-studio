import { Avatar, Badge } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function BadgeExample() {
  return (
    <PlaygroundPreview>
      {(["accent", "success", "warning", "danger"] as const).map((color, index) => (
        <Badge.Anchor key={color}>
          <Avatar><Avatar.Fallback>LA</Avatar.Fallback></Avatar>
          <Badge color={color} variant={index % 2 === 0 ? "primary" : "soft"} aria-label="Three notifications">3</Badge>
        </Badge.Anchor>
      ))}
    </PlaygroundPreview>
  );
}
