import { DateField, DatePicker, Label } from "@heroui/react";
import { PlaygroundPreview } from "../../components/ComponentPlayground";
import { DateCalendar } from "./DateCalendar";

export function DatePickerExample() {
  return (
    <PlaygroundPreview>
      <DatePicker>
        <Label>Meeting date</Label>
        <DateField.Group variant="secondary">
          <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
          <DateField.Suffix><DatePicker.Trigger><DatePicker.TriggerIndicator /></DatePicker.Trigger></DateField.Suffix>
        </DateField.Group>
        <DatePicker.Popover><DateCalendar label="Meeting date" /></DatePicker.Popover>
      </DatePicker>
    </PlaygroundPreview>
  );
}
