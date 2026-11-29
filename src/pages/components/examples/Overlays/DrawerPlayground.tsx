import { useState } from 'react';
import { Button, Drawer } from '@heroui/react';
import { PanelRight } from 'lucide-react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSelect } from '../../components/ControlSelect';
import { EDGE_PLACEMENTS } from '../../options';

const backdropVariants = [
  { key: 'opaque', label: 'Opaque' }, { key: 'blur', label: 'Blurred' },
  { key: 'transparent', label: 'Transparent' },
] as const;

export function DrawerPlayground() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<(typeof EDGE_PLACEMENTS)[number]['key']>('right');
  const [backdrop, setBackdrop] = useState<(typeof backdropVariants)[number]['key']>('opaque');
  return <>
    <PlaygroundControls>
      <ControlSelect label="Placement" value={placement} options={EDGE_PLACEMENTS} onChange={setPlacement} />
      <ControlSelect label="Background" value={backdrop} options={backdropVariants} onChange={setBackdrop} />
    </PlaygroundControls>
    <PlaygroundPreview>
      <Button variant="secondary" onPress={() => setOpen(true)}><PanelRight size={16}/> Open drawer</Button>
      <Drawer.Backdrop variant={backdrop} isOpen={open} onOpenChange={setOpen}>
          <Drawer.Content placement={placement}>
            <Drawer.Dialog>
            <Drawer.Header><Drawer.Heading>Project information</Drawer.Heading></Drawer.Header>
            <Drawer.Body><p>Este panel usa el Drawer disponible en @heroui/react.</p></Drawer.Body>
            <Drawer.Footer><Button variant="primary" onPress={() => setOpen(false)}>Close</Button></Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
      </Drawer.Backdrop>
    </PlaygroundPreview>
  </>;
}
