import { DateField, Label } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";

export function DateFieldExample() {
  return (
    <PlaygroundPreview>
      <DateField>
        <Label>Delivery date</Label>
        <DateField.Group>
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
        </DateField.Group>
      </DateField>
    </PlaygroundPreview>
  );
}
