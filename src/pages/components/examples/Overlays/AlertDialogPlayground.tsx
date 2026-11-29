import { useState } from 'react';
import { AlertDialog, Button } from '@heroui/react';
import { Trash2 } from 'lucide-react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSelect } from '../../components/ControlSelect';
import { ControlSegment } from '../../components/ControlSegment';
import { CHIP_COLORS, SIZES, type ChipColor, type Size } from '../../options';

export function AlertDialogPlayground() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<ChipColor>('danger');
  const [size, setSize] = useState<Size>('md');
  return <>
    <PlaygroundControls>
      <ControlSelect label="State" value={status} options={CHIP_COLORS} onChange={setStatus} />
      <ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} />
    </PlaygroundControls>
    <PlaygroundPreview>
      <Button variant="danger" onPress={() => setOpen(true)}><Trash2 size={16}/> Delete example</Button>
      <AlertDialog.Backdrop isOpen={open} onOpenChange={setOpen}>
          <AlertDialog.Container size={size}>
            <AlertDialog.Dialog>
              <AlertDialog.Header><AlertDialog.Icon status={status} /><AlertDialog.Heading>Delete this item?</AlertDialog.Heading></AlertDialog.Header>
              <AlertDialog.Body>This is a demo confirmation. No item will be deleted.</AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="secondary" onPress={() => setOpen(false)}>Cancel</Button>
                <Button variant="danger" onPress={() => { setConfirmed(true); setOpen(false); }}>Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
      </AlertDialog.Backdrop>
      {confirmed && <span className="text-xs text-muted">Demo action confirmed.</span>}
    </PlaygroundPreview>
  </>;
}
