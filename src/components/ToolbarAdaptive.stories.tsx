import { useState, type ComponentProps, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { Printer, Settings } from 'lucide-react';
import { ToolbarAdaptive } from './ToolbarAdaptive';
import { Button } from './Button';
import { Tabs } from './Tabs';

const meta: Meta<typeof ToolbarAdaptive> = {
  title: 'Components/ToolbarAdaptive',
  component: ToolbarAdaptive,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    left: { control: false },
    right: { control: false },
    children: { control: false },
    scrollRoot: { control: false },
    onStateChange: { control: false },
  },
};
export default meta;

type Story = StoryObj<typeof ToolbarAdaptive>;

const views = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
];

function useWorkersControls() {
  const [view, setView] = useState('grid');
  return {
    left: (
      <>
        <Button variant="tertiary" size="base">
          Oct 1 – Oct 19
        </Button>
        <Button variant="tertiary" size="base">
          Metrics Calculation
        </Button>
      </>
    ),
    right: (
      <>
        <Tabs items={views} value={view} onChange={setView} variant="box" size="base" />
        <Button variant="tertiary" size="base" leadingIcon={<Printer />}>
          Print
        </Button>
        <Button variant="tertiary" size="base" leadingIcon={<Settings />}>
          Settings
        </Button>
      </>
    ),
  };
}

/** Tall filler so the page can scroll under the bar. */
function Filler({ height = 2000 }: { height?: number }) {
  return (
    <div style={{ height, padding: 24, color: 'var(--text-secondary)' }}>
      Scroll down: after 4px the bar becomes a floating pill, and back at the top.
    </div>
  );
}

function Page({ children }: { children: ReactNode }) {
  return <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>{children}</div>;
}

function WorkersBar({
  pending,
  ...props
}: { pending?: boolean } & Omit<ComponentProps<typeof ToolbarAdaptive>, 'left' | 'right'>) {
  const { left, right } = useWorkersControls();
  const hide = (node: ReactNode) =>
    pending ? <div style={{ visibility: 'hidden', display: 'flex', gap: 8 }}>{node}</div> : node;
  return <ToolbarAdaptive left={hide(left)} right={hide(right)} {...props} />;
}

export const Playground: Story = {
  args: { threshold: 4 },
  render: (args) => (
    <Page>
      <WorkersBar {...args} />
      <Filler />
    </Page>
  ),
};

/** Primary reference: window scroll. The play function scrolls past the threshold and back. */
export const ScrollMorph: Story = {
  render: () => (
    <Page>
      <WorkersBar />
      <Filler />
    </Page>
  ),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId('header').firstElementChild as HTMLElement;
    await expect(card.dataset.state).toBe('top');
    window.scrollTo(0, 300);
    await waitFor(() => expect(card.dataset.state).toBe('floating'));
    window.scrollTo(0, 0);
    await waitFor(() => expect(card.dataset.state).toBe('top'));
  },
};

export const LeftOnly: Story = {
  render: () => (
    <Page>
      <ToolbarAdaptive left={<Button variant="tertiary" size="base">Oct 1 – Oct 19</Button>} />
      <Filler />
    </Page>
  ),
};

export const RightOnly: Story = {
  render: () => (
    <Page>
      <ToolbarAdaptive
        right={
          <Button variant="tertiary" size="base" leadingIcon={<Settings />}>
            Settings
          </Button>
        }
      />
      <Filler />
    </Page>
  ),
};

/** `children` replaces `left` / `right`; `className` lands on the card (stacked rows here). */
export const CustomLayout: Story = {
  render: () => (
    <Page>
      <ToolbarAdaptive>
        <div style={{ display: 'flex', gap: 8, flex: 1 }}>
          <Button variant="tertiary" size="base">Row one</Button>
          <Button variant="tertiary" size="base">Row two</Button>
        </div>
      </ToolbarAdaptive>
      <Filler />
    </Page>
  ),
};

/** The `.page-scroller` case: the bar watches its nearest scrollable ancestor, not the window. */
export const InnerScrollContainer: Story = {
  render: () => (
    <div style={{ height: '100vh', padding: 24, boxSizing: 'border-box', background: 'var(--bg)' }}>
      <div
        data-testid="scroller"
        style={{
          height: '100%',
          overflowY: 'auto',
          background: 'var(--surface-sunken)',
          borderRadius: 16,
        }}
      >
        <WorkersBar />
        <Filler />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId('header').firstElementChild as HTMLElement;
    const scroller = canvas.getByTestId('scroller');
    scroller.scrollTop = 300;
    await waitFor(() => expect(card.dataset.state).toBe('floating'));
    scroller.scrollTop = 0;
    await waitFor(() => expect(card.dataset.state).toBe('top'));
  },
};

/** The consumer hides controls with `invisible` while data loads; the bar keeps its size. */
export const ControlsPending: Story = {
  render: () => (
    <Page>
      <WorkersBar pending />
      <Filler />
    </Page>
  ),
};

const cards = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  name: ['Aguestin Morales', 'Ricardo Bucio', 'Ortega Sanchez', 'Jose Luis Aguilar'][i % 4],
  hue: (i * 47) % 360,
}));

/** Real-looking content: scroll and check that nothing shows in the strip above the pill. */
export const WithContent: Story = {
  render: () => (
    <Page>
      <WorkersBar />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 16,
          padding: '8px 24px 48px',
        }}
      >
        {cards.map((c) => (
          <div
            key={c.id}
            style={{
              background: 'var(--card-surface)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'inset 0 0 0 1px var(--border)',
              padding: 12,
            }}
          >
            <div
              style={{
                height: 180,
                borderRadius: 12,
                background: `linear-gradient(135deg, hsl(${c.hue} 40% 45%), hsl(${c.hue} 30% 70%))`,
              }}
            />
            <div style={{ padding: '12px 0 4px', textAlign: 'center', fontWeight: 500 }}>
              {c.name}
            </div>
          </div>
        ))}
      </div>
    </Page>
  ),
};

/** `floatOnMobile`: keeps the pill on narrow screens (default: edge-to-edge bar). Resize below 640px. */
export const FloatOnMobile: Story = {
  args: { floatOnMobile: true },
  render: (args) => (
    <Page>
      <WorkersBar {...args} />
      <Filler />
    </Page>
  ),
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
