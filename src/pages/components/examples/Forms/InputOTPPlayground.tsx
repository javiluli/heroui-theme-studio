import { useState } from 'react';
import { InputOTP } from '@heroui/react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSelect } from '../../components/ControlSelect';
import { ControlSwitch } from '../../components/ControlSwitch';

export function InputOTPPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<'primary' | 'secondary'>('primary');
  const [invalid, setInvalid] = useState(false);
  return <>
    <PlaygroundControls>
      <ControlSelect label="Variant" value={variant} onChange={setVariant}
        options={[{ key: 'primary', label: 'Primary' }, { key: 'secondary', label: 'Secondary' }]} />
      <ControlSwitch label="Disabled" value={disabled} onChange={setDisabled} />
      <ControlSwitch label="Invalid" value={invalid} onChange={setInvalid} />
    </PlaygroundControls>
    <PlaygroundPreview>
      <InputOTP aria-label="Verification code" variant={variant} isInvalid={invalid} maxLength={6} value={value} onChange={setValue} isDisabled={disabled}>
        <InputOTP.Group>
          <InputOTP.Slot index={0}/><InputOTP.Slot index={1}/><InputOTP.Slot index={2}/>
        </InputOTP.Group>
        <InputOTP.Separator/>
        <InputOTP.Group>
          <InputOTP.Slot index={3}/><InputOTP.Slot index={4}/><InputOTP.Slot index={5}/>
        </InputOTP.Group>
      </InputOTP>
      <span className="text-xs text-muted">{value.length} / 6 caracteres</span>
    </PlaygroundPreview>
  </>;
}
