import tokensRaw from './tokens.css?raw';

export type Theme = 'light' | 'dark';
type Map = Record<string, string>;

function block(css: string, opener: string): string {
  const start = css.indexOf(opener);
  if (start < 0) return '';
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(css.indexOf('{', start) + 1, i);
  }
  return '';
}

function parse(body: string): Map {
  const out: Map = {};
  for (const m of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

const css = tokensRaw.replace(/\/\*[\s\S]*?\*\//g, '');
const light = parse(block(css, ':root {'));
const darkOverrides = parse(block(css, "[data-theme='dark']"));

/** Raw (unresolved) value of a token in a theme; dark falls back to light. */
export function rawValue(name: string, theme: Theme): string {
  return (theme === 'dark' ? darkOverrides[name] : undefined) ?? light[name];
}

/** True when the dark block redeclares the token. */
export const hasDarkOverride = (name: string) => name in darkOverrides;

const CHANNELS = /^\d+,\s*\d+,\s*\d+$/;

/** Fully resolved value with every var() substituted. */
export function resolve(value: string, theme: Theme, depth = 0): string {
  const out = substitute(value, theme, depth);
  return CHANNELS.test(out) ? `rgb(${out})` : out;
}

function substitute(value: string, theme: Theme, depth: number): string {
  if (depth > 12) return value;
  const out = value.replace(/var\(--([\w-]+)\)/g, (_, n) => {
    const v = rawValue(n, theme);
    return v === undefined ? '' : substitute(v, theme, depth + 1);
  });
  return out;
}

const isColor = (v: string) => /^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(v);

export type Token = {
  name: string;
  raw: Record<Theme, string>;
  value: Record<Theme, string>;
};

export const allColorTokens: Token[] = Object.keys(light)
  .map((name) => {
    const raw = { light: rawValue(name, 'light'), dark: rawValue(name, 'dark') };
    return {
      name,
      raw,
      value: { light: resolve(raw.light, 'light'), dark: resolve(raw.dark, 'dark') },
    };
  })
  .filter((t) => isColor(t.value.light));

/** Scales and channel bases that exist only as raw material for other tokens. */
const PRIMITIVE_ONLY = /^(brand-main|brand-dark|brand-main-\d+|depth-\d+|depth-base|[\w-]+-rgb)$/;
export const isPrimitiveOnly = (name: string) => PRIMITIVE_ONLY.test(name);

export const channelTokens: Token[] = Object.keys(light)
  .filter((n) => CHANNELS.test(light[n]))
  .map((name) => {
    const raw = { light: rawValue(name, 'light'), dark: rawValue(name, 'dark') };
    return { name, raw, value: { light: resolve(raw.light, 'light'), dark: resolve(raw.dark, 'dark') } };
  });

/** Chain of var() references, e.g. press-neutral -> surface-muted. Ends at a token with a non-alias value. */
export function chain(name: string, theme: Theme): { names: string[]; end: string } {
  const names: string[] = [];
  let cur = name;
  for (let i = 0; i < 12; i++) {
    const m = /^var\(--([\w-]+)\)$/.exec(rawValue(cur, theme) ?? '');
    if (!m) break;
    names.push(m[1]);
    cur = m[1];
  }
  return { names, end: rawValue(cur, theme) };
}

/** Raw value has no var() reference: a plain literal. */
export const isLiteral = (name: string) => !/var\(/.test(light[name] ?? '');
