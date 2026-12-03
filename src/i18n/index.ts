import { createContext, useContext } from 'react';
import { en, type Strings } from './en';
import { sv } from './sv';

export type Lang = 'sv' | 'en';
export const STRINGS: Record<Lang, Strings> = { sv, en };

/** Fill "{a} plus {b}" style templates. */
export function fill(template: string, params: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in params ? String(params[k]) : `{${k}}`));
}

export const LangContext = createContext<Strings>(sv);
export const useStrings = () => useContext(LangContext);
