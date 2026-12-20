import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search } from 'lucide-react';
import { Button } from './Button';
import { TextField } from './TextField';
import { Dropdown } from './Dropdown';
import { Tabs } from './Tabs';
import { Checkbox } from './Checkbox';
import { RadioButton } from './RadioButton';
import { Switch } from './Switch';

const meta: Meta = {
  title: 'Foundations/Controls row',
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj;

const paddocks = [
  { value: 'north', label: 'North paddock' },
  { value: 'south', label: 'South paddock' },
  { value: 'east', label: 'East paddock' },
];
const tabItems = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
];

const rowStyle = { display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '0.5rem' } as const;
const captionStyle = {
  margin: '0 0 0.5rem',
  fontSize: 'var(--font-size-sm)',
  color: 'var(--text-tertiary)',
} as const;

function Row({ size }: { size: 'sm' | 'base' }) {
  const [dropdown, setDropdown] = useState<string | undefined>('south');
  const [tab, setTab] = useState('all');
  const [checked, setChecked] = useState(false);
  const [radio, setRadio] = useState(false);
  const [on, setOn] = useState(false);

  return (
    <div style={rowStyle}>
      <Button variant="secondary" size={size}>Secondary</Button>
      <TextField size={size} placeholder="Search…" leadingIcon={<Search />} aria-label="Search" />
      <Dropdown size={size} options={paddocks} value={dropdown} onChange={setDropdown} aria-label="Paddock" />
      <Tabs items={tabItems} value={tab} onChange={setTab} variant="box" size={size} />
      <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} label="Checkbox" />
      <RadioButton checked={radio} onChange={(e) => setRadio(e.target.checked)} label="Radio" />
      <Switch size={size} checked={on} onChange={(e) => setOn(e.target.checked)} label="Switch" />
    </div>
  );
}

export const ControlsRow: Story = {
  name: 'Controls row',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <p style={captionStyle}>base (36px, 44px on phones)</p>
        <Row size="base" />
      </div>
      <div>
        <p style={captionStyle}>sm (28px, 36px on phones)</p>
        <Row size="sm" />
      </div>
    </div>
  ),
};
