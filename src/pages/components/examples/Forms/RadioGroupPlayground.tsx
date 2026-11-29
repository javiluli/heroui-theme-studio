import { useState } from "react";
import { Label, Radio, RadioGroup } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSwitch } from "../../components/ControlSwitch";

const ORIENTATIONS = [{ key: "vertical", label: "Vertical" }, { key: "horizontal", label: "Horizontal" }] as const;

export function RadioGroupPlayground() {
  const [choice, setChoice] = useState("weekly");
  const [disabled, setDisabled] = useState(false);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("vertical");
  return (
    <>
      <PlaygroundControls>
        <ControlSwitch label="Disabled" value={disabled} onChange={setDisabled} />
        <ControlSelect label="Orientation" value={orientation} options={ORIENTATIONS} onChange={setOrientation} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <RadioGroup orientation={orientation} value={choice} onChange={setChoice} isDisabled={disabled}>
          <Label>Frequency</Label>
          {[["daily", "Daily"], ["weekly", "Weekly"]].map(([value, label]) => (
            <Radio key={value} value={value}>
              <Radio.Content>
                <Radio.Control><Radio.Indicator /></Radio.Control>
                {label}
              </Radio.Content>
            </Radio>
          ))}
        </RadioGroup>
      </PlaygroundPreview>
    </>
  );
}
