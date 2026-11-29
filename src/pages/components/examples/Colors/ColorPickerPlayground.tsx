import { useState } from 'react';
import { ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch, Label } from '@heroui/react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSelect } from '../../components/ControlSelect';
import { EDGE_PLACEMENTS } from '../../options';

export function ColorPickerPlayground() {
  const [color, setColor] = useState('#7555E8');
  const [placement, setPlacement] = useState<'bottom' | 'top' | 'left' | 'right'>('bottom');
  return <>
    <PlaygroundControls>
      <ControlSelect label="Placement" value={placement} options={EDGE_PLACEMENTS} onChange={setPlacement} />
    </PlaygroundControls>
    <PlaygroundPreview>
      <ColorPicker value={color} onChange={(next) => setColor(next.toString('hex').toUpperCase())}>
        <ColorPicker.Trigger>
          <ColorSwatch/>
          <span>{color} · Change</span>
        </ColorPicker.Trigger>
        <ColorPicker.Popover placement={placement}>
          <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness">
            <ColorArea.Thumb/>
          </ColorArea>
          <ColorSlider channel="hue" colorSpace="hsb">
            <ColorSlider.Track><ColorSlider.Thumb/></ColorSlider.Track>
          </ColorSlider>
          <ColorField><Label>HEX</Label><ColorField.Group><ColorField.Input/></ColorField.Group></ColorField>
        </ColorPicker.Popover>
      </ColorPicker>
      <div className="size-10 rounded-[var(--radius)] border border-border" style={{backgroundColor:color}} aria-label={'Sample color ' + color}/>
      <span className="text-xs text-muted">This color applies to the example only. It does not change --accent.</span>
    </PlaygroundPreview>
  </>;
}
