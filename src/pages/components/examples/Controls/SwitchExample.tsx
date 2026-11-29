import { useState } from "react";
import { Label, Switch } from "@heroui/react";
import { ControlSegment } from "../../components/ControlSegment";
import { ControlSwitch } from "../../components/ControlSwitch";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { SIZES, type Size } from "../../options";

export function SwitchExample() {
  const [size, setSize] = useState<Size>("md");
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <PlaygroundControls>
        <ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} />
        <ControlSwitch label="Disabled" value={disabled} onChange={setDisabled} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Switch size={size} isDisabled={disabled}>
          <Switch.Content><Switch.Control><Switch.Thumb /></Switch.Control><Label>Notifications</Label></Switch.Content>
        </Switch>
      </PlaygroundPreview>
    </>
  );
}
