import type { ComponentPropsWithRef, ElementType } from 'react';

/**
 * Props de un componente con `as`: las propias (`Props`) más las del elemento o componente
 * elegido, incluida su `ref`. Las propias tienen prioridad.
 */
export type PolymorphicProps<C extends ElementType, Props = object> = Props & { as?: C } & Omit<
    ComponentPropsWithRef<C>,
    keyof Props | 'as'
  >;
