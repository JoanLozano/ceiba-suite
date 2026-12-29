import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { enGB } from '../locales/enGB.js';
import { esES } from '../locales/esES.js';
import { CustomProvider } from './CustomProvider.js';
import { useCustom } from './useCustom.js';

function Probe() {
  const { locale, rtl } = useCustom();

  return (
    <p>
      {locale.common.loading} rtl:{String(rtl)}
    </p>
  );
}

const containerOf = (text: string) => screen.getByText(text).parentElement as HTMLElement;

describe('CustomProvider locale', () => {
  it('uses English without a provider', () => {
    render(<Probe />);

    expect(screen.getByText('Loading... rtl:false')).toBeInTheDocument();
  });

  it('uses English when no locale is given', () => {
    render(
      <CustomProvider>
        <Probe />
      </CustomProvider>,
    );

    expect(screen.getByText('Loading... rtl:false')).toBeInTheDocument();
  });

  it('changes the texts when the locale changes', () => {
    const { rerender } = render(
      <CustomProvider locale={enGB}>
        <Probe />
      </CustomProvider>,
    );

    rerender(
      <CustomProvider locale={esES}>
        <Probe />
      </CustomProvider>,
    );

    expect(screen.getByText('Cargando... rtl:false')).toBeInTheDocument();
  });
});

describe('CustomProvider colors', () => {
  it('applies only the given colors as CSS variables on its container', () => {
    render(
      <CustomProvider colors={{ primary: '#7c3aed', 'muted-foreground': '#525252' }}>
        <p>content</p>
      </CustomProvider>,
    );

    const { style } = containerOf('content');
    expect(style.getPropertyValue('--color-primary')).toBe('#7c3aed');
    expect(style.getPropertyValue('--color-muted-foreground')).toBe('#525252');
    expect(style.getPropertyValue('--color-danger')).toBe('');
    expect(document.documentElement.getAttribute('style')).toBeNull();
  });

  it('removes a color that is no longer given', () => {
    const { rerender } = render(
      <CustomProvider colors={{ primary: '#7c3aed' }}>
        <p>content</p>
      </CustomProvider>,
    );

    rerender(
      <CustomProvider>
        <p>content</p>
      </CustomProvider>,
    );

    expect(containerOf('content').style.getPropertyValue('--color-primary')).toBe('');
  });

  it('rejects color names that are not semantic tokens', () => {
    // @ts-expect-error `accent` is not a token
    render(<CustomProvider colors={{ accent: '#000000' }} />);
  });
});

describe('CustomProvider container', () => {
  it('does not affect layout or add semantics', () => {
    render(
      <CustomProvider>
        <p>content</p>
      </CustomProvider>,
    );

    const container = containerOf('content');
    expect(container.style.display).toBe('contents');
    expect(container).not.toHaveAttribute('role');
    expect(container).not.toHaveAttribute('dir');
  });

  it.each([
    [true, 'rtl'],
    [false, 'ltr'],
  ])('sets the text direction when rtl is %s', (rtl, dir) => {
    render(
      <CustomProvider rtl={rtl}>
        <Probe />
      </CustomProvider>,
    );

    expect(containerOf(`Loading... rtl:${rtl}`)).toHaveAttribute('dir', dir);
  });

  it('lets a nested provider take over', () => {
    render(
      <CustomProvider locale={esES}>
        <CustomProvider locale={enGB}>
          <Probe />
        </CustomProvider>
      </CustomProvider>,
    );

    expect(screen.getByText('Loading... rtl:false')).toBeInTheDocument();
  });
});
