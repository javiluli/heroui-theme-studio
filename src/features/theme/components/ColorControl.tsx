import { memo, useRef, useState, type CSSProperties } from "react";
import {
  Button,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  Label,
  Popover,
  parseColor,
  type Color,
} from "@heroui/react";
import { RotateCcw } from "lucide-react";
import type { ColorToken } from "../model";
import { readColorHex } from "../conversion";
import { TOKEN_DESCRIPTIONS } from "../token-descriptions";

interface ColorControlProps {
  token: ColorToken;
  value?: string;
  onChange: (token: ColorToken, color?: string) => void;
}

function pickerHex(color: Color): string {
  const format = Math.round(color.getChannelValue("alpha") * 255) === 255 ? "hex" : "hexa";
  return color.toString(format).toUpperCase();
}

/** Color tiles use HeroUI's native picker; only layout lives in our wrappers. */
export const ColorControl = memo(function ColorControl({
  token,
  value,
  onChange,
}: ColorControlProps) {
  const [pickerColor, setPickerColor] = useState(() => parseColor("#000000").toFormat("hsb"));
  const lastColor = useRef("#000000");
  const [overlayBackground, setOverlayBackground] = useState<string>();
  const openPicker = () => {
    const color = getComputedStyle(document.documentElement).getPropertyValue(`--${token}`).trim();
    const hex = readColorHex(color);
    lastColor.current = hex;
    setPickerColor(parseColor(hex).toFormat("hsb"));
    if (token === "overlay") setOverlayBackground(color);
  };

  const commitColor = (next: Color) => {
    setPickerColor(next.toFormat("hsb"));
    const hex = pickerHex(next);
    if (hex !== lastColor.current) {
      lastColor.current = hex;
      onChange(token, hex);
    }
  };

  const applyRgbColor = (next: Color) => {
    commitColor(next.withChannelValue("alpha", pickerColor.getChannelValue("alpha")));
  };

  return (
    <div className="min-w-0 rounded-(--field-radius) border border-separator bg-surface text-surface-foreground focus-within:border-focus"
    >
      <ColorPicker
        value={pickerColor}
        onChange={commitColor}
      >
        <ColorPicker.Trigger
          className="w-full min-w-0"
          aria-label={`Edit color for --${token}`}
          onPress={openPicker}
        >
          <span className="flex min-h-12 w-full min-w-0 items-center gap-1.5 p-1.5 text-left">
            <span className="shrink-0 rounded-md ring-1 ring-foreground/20" aria-hidden="true">
              <ColorSwatch
                className="max-[22rem]:size-5"
                color={pickerColor}
                shape="square"
                size="sm"
                style={{ "--color-swatch-current": `var(--${token})` } as CSSProperties}
              />
            </span>
            <code className="min-w-0 wrap-anywhere text-xs leading-4 font-medium">
              --{token}
            </code>
          </span>
        </ColorPicker.Trigger>

        <ColorPicker.Popover
          className="scrollbar-thin"
          placement="bottom end"
          style={token === "overlay" ? {
            "--overlay": overlayBackground,
          } as CSSProperties : undefined}
        >
          <Popover.Dialog aria-label={`Edit --${token}`}>
            <div className="flex min-w-0 w-full flex-col gap-3 p-1">
              <code className="min-w-0 break-all whitespace-normal text-xs font-semibold text-foreground">
                --{token}
              </code>
              <ColorArea
                aria-label="Saturation and brightness"
                className="h-32 max-w-full sm:h-auto"
                colorSpace="hsb"
                xChannel="saturation"
                yChannel="brightness"
              >
                <ColorArea.Thumb />
              </ColorArea>
              <ColorSlider aria-label="Hue" channel="hue" colorSpace="hsb">
                <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
              </ColorSlider>
              {(token === "field-border" || token === "backdrop" || token === "scrollbar-thumb") && (
                <ColorSlider channel="alpha">
                  <Label>Alpha</Label>
                  <ColorSlider.Output />
                  <ColorSlider.Track>
                    <ColorSlider.Thumb />
                  </ColorSlider.Track>
                </ColorSlider>
              )}
              <ColorField
                slot={null}
                aria-label={`Hex color for --${token}`}
                value={pickerColor}
                onChange={(next) => { if (next) applyRgbColor(next); }}
              >
                <ColorField.Group variant="secondary">
                  <ColorField.Prefix><ColorSwatch color={pickerColor} size="xs" /></ColorField.Prefix>
                  <ColorField.Input placeholder="Hex color" />
                </ColorField.Group>
              </ColorField>
              <p className="max-w-64 text-xs leading-relaxed text-overlay-foreground">{TOKEN_DESCRIPTIONS[`--${token}`]}</p>
              {value !== undefined && (
                <Button slot="close" size="sm" variant="ghost" onPress={() => onChange(token)}>
                  <RotateCcw size={14} aria-hidden="true" /> Reset color
                </Button>
              )}
            </div>
          </Popover.Dialog>
        </ColorPicker.Popover>
      </ColorPicker>
    </div>
  );
});
