import { createContext } from 'react';
import { enGB } from '../locales/enGB.js';
import type { Locale } from '../locales/types.js';

export interface CustomValue {
  locale: Locale;
  rtl: boolean;
  reduceMotion?: boolean;
}

export const defaultCustomValue: CustomValue = { locale: enGB, rtl: false };

export const CustomContext = createContext<CustomValue>(defaultCustomValue);
