import { useMemo, type CSSProperties, type ReactNode } from 'react';
import type { Locale } from '../locales/types.js';
import { CustomContext, defaultCustomValue } from './CustomContext.js';

export type ThemeColor =
  | 'background'
  | 'foreground'
  | 'muted-foreground'
  | 'primary'
  | 'border'
  | 'danger'
  | 'success';

export interface CustomProviderProps {
  /** Textos de los componentes. Por defecto, inglés (`enGB`). */
  locale?: Locale;
  /** Dirección del texto. Si se omite, se hereda la del documento. */
  rtl?: boolean;
  /** Reemplaza colores semánticos para el contenido de este provider. */
  colors?: Partial<Record<ThemeColor, string>>;
  /** Reduce las animaciones. Si se omite, se usa la preferencia del sistema. */
  reduceMotion?: boolean;
  children?: ReactNode;
}

function containerStyle(colors: CustomProviderProps['colors'] = {}): CSSProperties {
  const variables = Object.entries(colors).map(([name, value]) => [`--color-${name}`, value]);

  // `contents`: el contenedor lleva las variables sin intervenir en el diseño.
  return { display: 'contents', ...Object.fromEntries(variables) };
}

function direction(rtl: boolean | undefined) {
  if (rtl === undefined) return undefined;

  return rtl ? 'rtl' : 'ltr';
}

export function CustomProvider({
  locale = defaultCustomValue.locale,
  rtl,
  colors,
  reduceMotion,
  children,
}: CustomProviderProps) {
  const value = useMemo(
    () => ({ locale, rtl: rtl ?? defaultCustomValue.rtl, reduceMotion }),
    [locale, rtl, reduceMotion],
  );

  return (
    <CustomContext value={value}>
      <div dir={direction(rtl)} style={containerStyle(colors)}>
        {children}
      </div>
    </CustomContext>
  );
}
