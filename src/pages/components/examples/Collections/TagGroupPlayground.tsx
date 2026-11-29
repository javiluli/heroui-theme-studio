import { useState } from 'react';
import { Button, Description, Label, ErrorMessage, Tag, TagGroup } from '@heroui/react';
import { PlaygroundControls, PlaygroundPreview } from '../../components/ComponentPlayground';
import { ControlSelect } from '../../components/ControlSelect';
import { ControlSegment } from '../../components/ControlSegment';
import { SIZES, type Size } from '../../options';

export function TagGroupPlayground() {
  const [tags, setTags] = useState(['Design','React','HeroUI']);
  const [size, setSize] = useState<Size>('md');
  const [variant, setVariant] = useState<'default' | 'surface'>('default');
  return <>
    <PlaygroundControls>
      <ControlSelect label="Variant" value={variant} onChange={setVariant}
        options={[{ key: 'default', label: 'Default' }, { key: 'surface', label: 'Surface' }]} />
      <ControlSegment label="Size" value={size} options={SIZES} onChange={setSize} />
    </PlaygroundControls>
    <PlaygroundPreview>
      <TagGroup size={size} variant={variant} onRemove={(keys) => setTags((items) => items.filter((tag) => !keys.has(tag)))}>
        <Label>Tags</Label>
        <TagGroup.List items={tags.map((tag) => ({id:tag,label:tag}))}>
          {(tag) => <Tag id={tag.id} textValue={tag.label}>{tag.label}<Tag.RemoveButton/></Tag>}
        </TagGroup.List>
        <Description>Removing a tag does not change the theme.</Description>
        {!tags.length && <ErrorMessage>Select at least one tag.</ErrorMessage>}
      </TagGroup>
      <Button size="sm" variant="secondary" onPress={() => setTags(['Design','React','HeroUI'])}>Reset</Button>
    </PlaygroundPreview>
  </>;
}
