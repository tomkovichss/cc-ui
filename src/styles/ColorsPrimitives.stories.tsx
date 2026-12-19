import type { Meta, StoryObj } from '@storybook/react-vite';
import { allColorTokens, channelTokens, isLiteral, isPrimitiveOnly } from './colorDocs';
import { Group, PrimitiveTable, styles } from './colorDocsUi';

const byName = (re: RegExp) => allColorTokens.filter((t) => re.test(t.name));

function PrimitivesPage() {
  const brand = [...byName(/^brand-(main|dark)$/), ...byName(/^brand-main-\d+$/)];
  const depth = byName(/^depth-\d+$/);
  const channels = channelTokens;
  const literals = allColorTokens.filter((t) => isLiteral(t.name) && !isPrimitiveOnly(t.name));
  return (
    <div className={styles.page}>
      <p className={styles.intro}>
        Raw values only: brand and depth scales, RGB channel bases, status base colours and raw literals. Components never use these directly where a semantic token exists. Each row shows the light value.
      </p>
      <Group title="Brand scale" note="Solid brand colours and alpha steps of --brand-main-rgb.">
        <PrimitiveTable tokens={brand} />
      </Group>
      <Group title="Depth scale" note="Neutral overlays on --depth-base: dark ink.">
        <PrimitiveTable tokens={depth} />
      </Group>
      <Group title="RGB channels" note="Bare r, g, b triplets used inside rgba(var(--…), a).">
        <PrimitiveTable tokens={channels} />
      </Group>
      <Group title="Status literals" note="Base colours of the danger, success and warning tones.">
        <PrimitiveTable tokens={literals.filter((t) => /^(danger|success|warning)/.test(t.name))} />
      </Group>
      <Group title="Shadow and on-dark literals">
        <PrimitiveTable tokens={literals.filter((t) => /^(shadow|on-dark)/.test(t.name))} />
      </Group>
    </div>
  );
}

const meta: Meta = { title: 'Foundations/Colors/Primitives' };
export default meta;

export const Primitives: StoryObj = { render: () => <PrimitivesPage /> };
