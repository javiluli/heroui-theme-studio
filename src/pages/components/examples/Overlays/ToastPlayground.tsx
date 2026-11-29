import { useState } from "react";
import { Button, Toast, toast } from "@heroui/react";
import { Bell } from "lucide-react";
import { PlaygroundControls, PlaygroundPreview } from "../../components/ComponentPlayground";
import { ControlSelect } from "../../components/ControlSelect";
import { CHIP_COLORS, type ChipColor } from "../../options";

export function ToastPlayground() {
  const [variant, setVariant] = useState<ChipColor>("success");
  return (
    <>
      <PlaygroundControls>
        <ControlSelect label="Variant" value={variant} options={CHIP_COLORS} onChange={setVariant} />
      </PlaygroundControls>
      <PlaygroundPreview>
        <Toast.Provider />
        <Button
          variant="primary"
          onPress={() => toast("Changes saved", { variant })}
        >
          <Bell size={16} /> Show toast
        </Button>
      </PlaygroundPreview>
    </>
  );
}
