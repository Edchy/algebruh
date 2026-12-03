import { createContext, useContext } from 'react';
import { en, type Strings } from './en';
import { sv } from './sv';

export type Lang = 'sv' | 'en';
/** Keep "4 + 3 = 7" on one line: the spaces around a math sign never break. */
export function glue<T>(v: T): T {
  if (typeof v === 'string') return v.replace(/(\S) ([+−=·÷]) (?=\S)/g, '$1\u00a0$2\u00a0') as T;
  if (Array.isArray(v)) return v.map(glue) as T;
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, glue(x)])) as T;
  }
  return v;
}

export const STRINGS: Record<Lang, Strings> = { sv: glue(sv), en: glue(en) };

/** Fill "{a} plus {b}" style templates. */
export function fill(template: string, params: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in params ? String(params[k]) : `{${k}}`));
}

export const LangContext = createContext<Strings>(STRINGS.sv);
export const useStrings = () => useContext(LangContext);
