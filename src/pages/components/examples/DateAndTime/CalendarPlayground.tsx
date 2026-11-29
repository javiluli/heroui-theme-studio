import { useState } from "react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSwitch } from "../../components/ControlSwitch";
import { DateCalendar } from "./DateCalendar";

export function CalendarPlayground() {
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
        <DateCalendar disabled={disabled} />
      </PlaygroundPreview>
    </>
  );
}
