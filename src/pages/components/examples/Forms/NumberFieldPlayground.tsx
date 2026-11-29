import { useState } from "react";
import { FieldError, Label, NumberField } from "@heroui/react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { ControlSwitch } from "../../components/ControlSwitch";

const FIELD_VARIANTS = [{ key: "primary", label: "Primary" }, { key: "secondary", label: "Secondary" }] as const;

export function NumberFieldPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [amount, setAmount] = useState(12);
  const [variant, setVariant] = useState<"primary" | "secondary">("primary");
  return (
    <>
      <PlaygroundControls>
        <ControlSelect label="Variant" value={variant} options={FIELD_VARIANTS} onChange={setVariant} />
        <ControlSwitch label="Disabled" value={disabled} onChange={setDisabled} />
        <ControlSwitch label="Invalid" value={invalid} onChange={setInvalid} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <NumberField variant={variant} value={amount} minValue={0} maxValue={100}
          onChange={setAmount} isDisabled={disabled} isInvalid={invalid}>
          <Label>Amount</Label>
          <NumberField.Group>
            <NumberField.DecrementButton />
            <NumberField.Input />
            <NumberField.IncrementButton />
          </NumberField.Group>
          <FieldError>Check the amount.</FieldError>
        </NumberField>
      </PlaygroundPreview>
    </>
  );
}
