import type { ElementType, ReactNode } from 'react';
import { cn } from '../../utils/cn.js';
import type { PolymorphicProps } from '../../utils/polymorphic.js';

export type VisuallyHiddenProps<C extends ElementType = 'span'> = PolymorphicProps<
  C,
  { className?: string; children?: ReactNode }
>;

/** Oculta su contenido a la vista y lo deja disponible para los lectores de pantalla. */
export function VisuallyHidden<C extends ElementType = 'span'>({
  as,
  className,
  ...rest
}: VisuallyHiddenProps<C>) {
  const Component: ElementType = as ?? 'span';

  return <Component {...rest} className={cn('sr-only', className)} />;
}
