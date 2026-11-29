import { useState } from "react";
import { Label, TimeField } from "@heroui/react";
import { CalendarDays } from "lucide-react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";

export function TimeFieldPlayground() {
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch
          label="Disabled"
          value={disabled}
          onChange={setDisabled}
        />
      </PlaygroundControls>
      <PlaygroundPreview>
        <TimeField isDisabled={disabled}>
          <Label>Delivery time</Label>
          <TimeField.Group>
            <TimeField.Input>
              {(segment) => <TimeField.Segment segment={segment} />}
            </TimeField.Input>
          </TimeField.Group>
        </TimeField>
        <CalendarDays size={20} />
      </PlaygroundPreview>
    </>
  );
}
