import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { SelectionIndicator } from "react-aria-components/SelectionIndicator";
import type { ControlOption } from "./ControlSelect";
import "./control-segment.css";

export function ControlSegment<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: readonly ControlOption<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="grid min-w-0 gap-1">
      <span aria-hidden="true" className="font-mono text-xs leading-4 text-muted">{label}</span>
      <ToggleButtonGroup
        aria-label={label}
        className="control-segment"
        size="sm"
        fullWidth
        disallowEmptySelection
        selectionMode="single"
        selectedKeys={[value]}
        onSelectionChange={(keys) => {
          const selected = options.find(({ key }) => keys.has(key));
          if (selected) onChange(selected.key);
        }}
      >
        {options.map(({ key, label: optionLabel }) => (
          <ToggleButton key={key} id={key} aria-label={`${key} (${optionLabel})`} className="control-segment-option" variant="ghost">
            <SelectionIndicator className="control-segment-indicator" aria-hidden="true" />
            {key}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}
