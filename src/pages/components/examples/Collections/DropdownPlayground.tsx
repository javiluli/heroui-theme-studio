import { useState } from 'react';
import { Button, Dropdown } from '@heroui/react';
import { MoreHorizontal, MessageCircle, Trash2, Pencil } from 'lucide-react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSwitch } from '../../components/ControlSwitch';

export function DropdownPlayground() {
  const [lastAction, setLastAction] = useState('None');
  const [disabled, setDisabled] = useState(false);
  return <>
    <PlaygroundControls><ControlSwitch label="Disabled" value={disabled} onChange={setDisabled}/></PlaygroundControls>
    <PlaygroundPreview>
      <Dropdown>
        <Button variant="secondary" isDisabled={disabled}><MoreHorizontal size={16}/> Actions</Button>
        <Dropdown.Popover>
          <Dropdown.Menu onAction={(key) => setLastAction(String(key))}>
            <Dropdown.Item id="edit" textValue="Edit"><Pencil size={15}/> Edit</Dropdown.Item>
            <Dropdown.Item id="share" textValue="Share"><MessageCircle size={15}/> Share</Dropdown.Item>
            <Dropdown.Item id="delete" textValue="Delete"><Trash2 size={15}/> Delete</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
      <span className="text-xs text-muted">Last action: {lastAction}</span>
    </PlaygroundPreview>
  </>;
}
