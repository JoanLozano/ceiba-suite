import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { VisuallyHidden } from './index.js';

afterEach(cleanup);

describe('VisuallyHidden', () => {
  it('renders a span that is hidden only visually', () => {
    render(<VisuallyHidden>Close</VisuallyHidden>);
    const element = screen.getByText('Close');

    expect(element.tagName).toBe('SPAN');
    expect(element).toHaveClass('sr-only');
    expect(element).not.toHaveAttribute('aria-hidden');
  });

  it('gives its text as accessible name to a control', () => {
    render(
      <button type="button">
        <VisuallyHidden>Close</VisuallyHidden>
      </button>,
    );

    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('renders another element with its attributes, keeping extra classes', () => {
    render(
      <>
        <VisuallyHidden as="label" htmlFor="search" className="focus:not-sr-only">
          Search
        </VisuallyHidden>
        <input id="search" />
      </>,
    );

    expect(screen.getByLabelText('Search')).toBeInTheDocument();
    expect(screen.getByText('Search')).toHaveClass('sr-only', 'focus:not-sr-only');
  });

  it('passes ref and events to the element', () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(
      <VisuallyHidden as="button" type="button" ref={ref} onClick={onClick}>
        Skip
      </VisuallyHidden>,
    );

    ref.current?.click();

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('accepts a custom component in `as`, with its props', () => {
    const Tag = ({ label, ...rest }: { label: string; className?: string }) => (
      <em {...rest}>{label}</em>
    );
    render(<VisuallyHidden as={Tag} label="Custom" />);

    expect(screen.getByText('Custom')).toHaveClass('sr-only');
  });

  // Solo se comprueban con `pnpm typecheck`; no se renderizan.
  it('types attributes according to `as`', () => {
    const invalid = () => [
      // @ts-expect-error `htmlFor` no existe en un `span`
      <VisuallyHidden key="1" htmlFor="search" />,
      // @ts-expect-error `href` no existe en un `button`
      <VisuallyHidden key="2" as="button" href="/" />,
      // @ts-expect-error la `ref` debe ser del elemento elegido
      <VisuallyHidden key="3" as="a" ref={createRef<HTMLButtonElement>()} />,
    ];

    expect(invalid).toBeTypeOf('function');
  });
});
