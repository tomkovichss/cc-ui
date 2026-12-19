import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Card, Checkbox, MenuItem, Menu, Tag, TextField } from '../index';
import { Example, Group, styles } from './colorDocsUi';

const T = ({ children }: { children: string }) => <code>{children}</code>;

function UsagePage() {
  const [checked, setChecked] = useState(true);
  return (
    <div className={styles.page}>
      <p className={styles.intro}>What each semantic token is used for, with live components. Switch the theme in the toolbar to see both.</p>

      <Group title="Surfaces">
        <div className={styles.examples}>
          <Example caption={<>Card on page background. <T>--bg</T> behind, <T>--card-surface</T> in front.</>}>
            <Card fluid>Card on the page</Card>
          </Example>
          <Example stage="card" caption={<><T>--surface-sunken</T> recessed area inside a white surface.</>}>
            <div className={`${styles.box} ${styles.boxSunken}`}>Table header, code block</div>
          </Example>
          <Example stage="card" caption={<><T>--surface-muted</T> disabled field, skeleton.</>}>
            <div className={`${styles.box} ${styles.boxMuted}`}>Skeleton / disabled</div>
            <TextField label="Disabled field" placeholder="Disabled" disabled />
          </Example>
        </div>
      </Group>

      <Group title="Borders">
        <div className={styles.examples}>
          <Example caption={<><T>--border</T> container, card outline.</>}>
            <div className={`${styles.borderBox} ${styles.bContainer}`}>Container</div>
          </Example>
          <Example caption={<><T>--border-subtle</T> inner dividers.</>}>
            <div className={`${styles.borderBox} ${styles.bSubtle}`}>Divider-level line</div>
          </Example>
          <Example caption={<><T>--border-input</T> text input outline.</>} stage="card">
            <TextField label="Input" placeholder="Type here" />
          </Example>
          <Example caption={<><T>--border-control</T> checkbox, radio, switch outline.</>} stage="card">
            <Checkbox checked={false} onChange={() => setChecked(false)} label="Unchecked control" />
          </Example>
        </div>
      </Group>

      <Group title="Text">
        <div className={styles.examples}>
          <Example stage="card" caption={<><T>--text-primary</T>, <T>--text-secondary</T>, <T>--text-tertiary</T> on <T>--card-surface</T>.</>}>
            <span className={styles.text1}>Primary: headings and body</span>
            <span className={styles.text2}>Secondary: descriptions</span>
            <span className={styles.text3}>Tertiary: hints and meta</span>
          </Example>
          <Example caption={<><T>--text-primary</T>, <T>--text-secondary</T>, <T>--text-tertiary</T> on <T>--bg</T>.</>}>
            <span className={styles.text1}>Primary: headings and body</span>
            <span className={styles.text2}>Secondary: descriptions</span>
            <span className={styles.text3}>Tertiary: hints and meta</span>
          </Example>
        </div>
      </Group>

      <Group title="Brand">
        <div className={styles.examples}>
          <Example stage="card" caption={<><T>--brand-text</T> link and selected label.</>}>
            <span className={styles.brandText}>Open details</span>
            <Button variant="link">Link button</Button>
          </Example>
          <Example stage="card" caption={<><T>--brand-bg</T> fill with <T>--brand-text</T> on it.</>}>
            <div className={`${styles.box} ${styles.brandBg}`}>Selected area</div>
          </Example>
          <Example stage="card" caption={<>Buttons: <T>--brand-main</T> fill on primary; tertiary hover <T>--brand-main-10</T>, pressed <T>--press-brand</T>.</>}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <div className={styles.lineRow}>
              <div className={`${styles.line} ${styles.hoverRow}`}>Tertiary hover</div>
              <div className={`${styles.line} ${styles.pressRow}`}>Tertiary pressed</div>
            </div>
          </Example>
        </div>
      </Group>

      <Group title="Hover and pressed" note="Hover is lighter, pressed is darker than hover (flipped in dark theme).">
        <div className={styles.examples}>
          <Example stage="card" caption={<>Menu items: hover <T>--brand-main-10</T>, pressed <T>--press-brand</T>. Hover and press to see.</>}>
            <Menu>
              <MenuItem>Hover or press me</MenuItem>
              <MenuItem selected>Selected</MenuItem>
              <MenuItem destructive>Destructive</MenuItem>
            </Menu>
          </Example>
          <Example stage="card" caption={<>Static: hover row <T>--brand-main-10</T>, pressed row <T>--press-brand</T>.</>}>
            <div className={styles.lineRow}>
              <div className={`${styles.line} ${styles.hoverRow}`}>Hover</div>
              <div className={`${styles.line} ${styles.pressRow}`}>Pressed</div>
            </div>
          </Example>
          <Example caption={<><T>--track-bg</T> track with <T>--track-selected</T> pill, <T>--border-track</T> hairline.</>}>
            <div className={styles.track}>
              <span className={`${styles.trackItem} ${styles.trackSelected}`}>Day</span>
              <span className={styles.trackItem}>Week</span>
              <span className={styles.trackItem}>Month</span>
            </div>
          </Example>
        </div>
      </Group>

      <Group title="Status" note="Tones: -text ink, -bg tag fill, -surface large area, -border hairline.">
        <div className={styles.examples}>
          <Example stage="card" caption={<><T>--danger-surface</T> + <T>--danger-text</T> + <T>--danger-border</T></>}>
            <div className={`${styles.tTone} ${styles.dangerTone}`}><b>Error.</b> Something went wrong.</div>
          </Example>
          <Example stage="card" caption={<><T>--success-surface</T> + <T>--success-text</T> + <T>--success-border</T></>}>
            <div className={`${styles.tTone} ${styles.successTone}`}><b>Done.</b> Saved successfully.</div>
          </Example>
          <Example stage="card" caption={<><T>--warning-surface</T> + <T>--warning-text</T> + <T>--warning-border</T></>}>
            <div className={`${styles.tTone} ${styles.warningTone}`}><b>Heads up.</b> Check the values.</div>
          </Example>
          <Example stage="card" caption={<>Tags use <T>--*-bg</T> and <T>--*-text</T>.</>}>
            <div className={styles.tagRow}>
              <Tag variant="danger">Danger</Tag>
              <Tag variant="success">Success</Tag>
              <Tag variant="warning">Warning</Tag>
              <Tag variant="accent">Accent</Tag>
              <Tag variant="neutral">Neutral</Tag>
            </div>
          </Example>
          <Example stage="card" caption={<>Field error: <T>--danger-text</T>.</>}>
            <TextField label="Email" defaultValue="nope" error="Enter a valid email" />
          </Example>
          <Example stage="card" caption={<>Checkbox selected: <T>--brand-main</T>.</>}>
            <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} label="Selected control" />
          </Example>
        </div>
      </Group>
    </div>
  );
}

const meta: Meta = { title: 'Foundations/Colors/Usage' };
export default meta;

export const Usage: StoryObj = { render: () => <UsagePage /> };
