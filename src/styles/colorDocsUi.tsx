import type { ReactNode } from 'react';
import { chain, resolve, type Theme, type Token } from './colorDocs';
import styles from './colorDocs.stories.module.css';

export { styles };

export function Swatch({ color, small }: { color: string; small?: boolean }) {
  return (
    <span className={`${styles.swatch} ${small ? styles.swatchSm : ''}`}>
      <span className={styles.swatchFill} style={{ background: color }} />
    </span>
  );
}

export function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className={styles.group}>
      <h3 className={styles.groupTitle}>{title}</h3>
      {note && <p className={styles.groupNote}>{note}</p>}
      {children}
    </section>
  );
}

function ValueCell({ token, theme }: { token: Token; theme: Theme }) {
  return (
    <div className={styles.cell}>
      <Swatch color={token.value[theme]} />
      <div className={styles.cellText}>
        <span className={styles.value}>{token.raw[theme]}</span>
        {token.raw[theme] !== token.value[theme] && <span className={styles.value}>{token.value[theme]}</span>}
      </div>
    </div>
  );
}

/** Dark theme is paused: flip to true to show the dark columns again. */
const SHOW_DARK = false;

export function PrimitiveTable({ tokens }: { tokens: Token[] }) {
  return (
    <div className={`${styles.table} ${SHOW_DARK ? '' : styles.lightOnly}`}>
      <div className={styles.head}>
        <span>Token</span>
        <span>Light</span>
        {SHOW_DARK && <span>Dark</span>}
      </div>
      {tokens.map((t) => (
        <div key={t.name} className={styles.row}>
          <span className={styles.name}>--{t.name}</span>
          <ValueCell token={t} theme="light" />
          {SHOW_DARK && <ValueCell token={t} theme="dark" />}
        </div>
      ))}
    </div>
  );
}

function Mapping({ token, theme }: { token: Token; theme: Theme }) {
  const { names, end } = chain(token.name, theme);
  const color = token.value[theme];
  if (names.length === 0) {
    const alpha = /^rgba\(var\(--([\w-]+)\),\s*([\d.]+)\)$/.exec(end);
    return (
      <div className={styles.cell}>
        <Swatch color={color} />
        <div className={styles.cellText}>
          <span className={styles.own}>{alpha ? `own value: alpha ${alpha[2]} of --${alpha[1]}` : 'own value'}</span>
          <span className={styles.value}>{end}</span>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.cell}>
      <Swatch color={color} />
      <div className={styles.cellText}>
        <div className={styles.chain}>
          {names.map((n) => (
            <span key={n} className={styles.chain}>
              <span aria-hidden>→</span>
              <span className={styles.chip}>
                <Swatch small color={resolve(`var(--${n})`, theme)} />
                --{n}
              </span>
            </span>
          ))}
        </div>
        <span className={styles.value}>{end}</span>
      </div>
    </div>
  );
}

export function SemanticTable({ tokens, describe }: { tokens: Token[]; describe: (name: string) => string }) {
  return (
    <div className={`${styles.table} ${styles.semantic} ${SHOW_DARK ? '' : styles.lightOnly}`}>
      <div className={styles.head}>
        <span>Token</span>
        <span>Role</span>
        <span>Light maps to</span>
        {SHOW_DARK && <span>Dark maps to</span>}
      </div>
      {tokens.map((t) => (
        <div key={t.name} className={styles.row}>
          <div className={styles.cell}>
            <Swatch color={`var(--${t.name})`} />
            <span className={styles.name}>--{t.name}</span>
          </div>
          <span className={styles.desc}>{describe(t.name)}</span>
          <Mapping token={t} theme="light" />
          {SHOW_DARK && <Mapping token={t} theme="dark" />}
        </div>
      ))}
    </div>
  );
}

export function Example({ caption, children, stage = 'bg' }: { caption: ReactNode; children: ReactNode; stage?: 'bg' | 'card' }) {
  return (
    <div className={styles.example}>
      <div className={`${styles.stage} ${stage === 'bg' ? styles.stageBg : styles.stageCard}`}>{children}</div>
      <div className={styles.caption}>{caption}</div>
    </div>
  );
}
