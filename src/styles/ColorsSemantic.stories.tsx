import type { Meta, StoryObj } from '@storybook/react-vite';
import { allColorTokens, isPrimitiveOnly } from './colorDocs';
import { Group, SemanticTable, styles } from './colorDocsUi';

const ROLES: Record<string, string> = {
  'text-primary': 'Main text and headings',
  'text-secondary': 'Supporting text, descriptions, captions',
  'text-tertiary': 'Hints, placeholders, meta text',
  bg: 'Page background, the layer cards sit on',
  'card-surface': 'White surface: cards, popovers, inputs, selected track pill',
  'surface-sunken': 'Slightly recessed area inside a surface (table header, code block)',
  'surface-muted': 'Disabled field, skeleton, neutral pressed fill',
  'surface-muted-inverse': 'Muted fill on dark backgrounds',
  border: 'Outline of containers and cards',
  'border-subtle': 'Inner dividers inside a container',
  'border-input': 'Outline of text inputs and secondary buttons',
  'border-control': 'Outline of checkbox, radio and switch',
  'border-track': 'Hairline around the grey segmented-control track',
  'brand-bg': 'Light brand fill (selected row, info area)',
  'brand-text': 'Brand-coloured text: links, selected labels',
  'press-neutral': 'Pressed fill for neutral rows and ghost buttons',
  'press-brand': 'Pressed fill, brand tint (light)',
  'press-brand-strong': 'Pressed fill, brand tint (strong)',
  'press-danger': 'Pressed fill for danger actions',
  'track-bg': 'Segmented-control track (Tabs box, Toggle, Sidebar switcher)',
  'track-selected': 'Selected pill on the track',
  'danger-text': 'Danger ink',
  'danger-text-dark': 'Stronger danger ink for hover',
  'danger-bg': 'Danger tag / icon fill',
  'danger-surface': 'Large danger areas, lighter than -bg',
  'danger-border': 'Hairline on danger surface',
  'success-text': 'Success ink',
  'success-text-dark': 'Stronger success ink for hover',
  'success-bg': 'Success tag / icon fill',
  'success-surface': 'Large success areas, lighter than -bg',
  'success-border': 'Hairline on success surface',
  'success-border-strong': 'Stronger success outline',
  'warning-text': 'Warning ink',
  'warning-bg': 'Warning tag / icon fill',
  'warning-surface': 'Large warning areas, lighter than -bg',
  'warning-border': 'Hairline on warning surface',
  'disabled-bg': 'Disabled control fill',
  'disabled-text': 'Disabled control text',
  'shadow-popover-color': 'Colour of popover shadow',
  overlay: 'Modal backdrop',
  'scrollbar-thumb': 'Scrollbar thumb',
  'scrollbar-thumb-hover': 'Scrollbar thumb on hover',
  'on-dark-ring': 'Outline of onDark button',
  'on-dark-20': 'onDark spinner, outer part',
  'on-dark-10': 'onDark spinner, inner part',
};

function describe(name: string): string {
  if (ROLES[name]) return ROLES[name];
  if (/^danger-\d+$/.test(name)) return `Danger colour at ${name.split('-')[1]}% alpha`;
  if (name.startsWith('shadow-btn')) return 'Button volume edge / shine colour';
  return '—';
}

const semantic = allColorTokens.filter((t) => !isPrimitiveOnly(t.name));
const pick = (re: RegExp) => semantic.filter((t) => re.test(t.name));

function SemanticPage() {
  const used = new Set<string>();
  const take = (re: RegExp) => {
    const list = pick(re).filter((t) => !used.has(t.name));
    list.forEach((t) => used.add(t.name));
    return list;
  };
  const groups: [string, string, ReturnType<typeof take>][] = [
    ['Text', 'Ink on surfaces.', take(/^text-/)],
    ['Surface and background', 'Page, white surfaces, recessed and muted fills.', take(/^(bg|card-surface|surface-)/)],
    ['Border', 'Outlines by purpose: container, divider, input, control.', take(/^border/)],
    ['Brand', 'Brand-coloured text and fills.', take(/^brand-/)],
    ['State (hover and press)', 'Hover is lighter, pressed is darker than hover. Flipped in dark theme.', take(/^press-/)],
    ['Track', 'Segmented-control track and selected pill.', take(/^track-/)],
    ['Status: danger', 'Ink, fills, surface and hairlines.', take(/^danger-/)],
    ['Status: success', '', take(/^success-/)],
    ['Status: warning', '', take(/^warning-/)],
    ['Disabled', '', take(/^disabled-/)],
    ['Shadow and overlay colours', '', take(/^(shadow-|overlay|on-dark|scrollbar)/)],
  ];
  const other = semantic.filter((t) => !used.has(t.name));
  if (other.length) groups.push(['Other', '', other]);
  return (
    <div className={styles.page}>
      <p className={styles.intro}>
        Role tokens, grouped by what they are for. The table shows the primitive the token points to
        (follow the arrows; chain ends at a raw value), or marks it as an own value.
      </p>
      {groups.map(([title, note, tokens]) =>
        tokens.length ? (
          <Group key={title} title={title} note={note || undefined}>
            <SemanticTable tokens={tokens} describe={describe} />
          </Group>
        ) : null,
      )}
    </div>
  );
}

const meta: Meta = { title: 'Foundations/Colors/Semantic' };
export default meta;

export const Semantic: StoryObj = { render: () => <SemanticPage /> };
