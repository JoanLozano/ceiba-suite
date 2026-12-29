import { cn } from '../../utils/cn.js';
import { Transition, type TransitionProps } from './Transition.js';
import { reflow } from './useTransition.js';

export type CollapseDimension = 'height' | 'width';

export interface CollapseProps extends TransitionProps {
  dimension?: CollapseDimension | (() => CollapseDimension);
  getDimensionValue?: (dimension: CollapseDimension, element: Element) => number;
}

const MOVING = {
  height: 'relative overflow-hidden transition-[height] duration-300 ease-in-out',
  width: 'relative overflow-hidden transition-[width] duration-300 ease-in-out',
};

const DIMENSIONS = {
  height: { offset: 'offsetHeight', scroll: 'scrollHeight', margins: ['marginTop', 'marginBottom'] },
  width: { offset: 'offsetWidth', scroll: 'scrollWidth', margins: ['marginLeft', 'marginRight'] },
} as const;

function defaultDimensionValue(dimension: CollapseDimension, element: Element) {
  const { offset, margins } = DIMENSIONS[dimension];
  const style = getComputedStyle(element);
  const size = (element as HTMLElement)[offset];

  return margins.reduce((total, margin) => total + (parseInt(style[margin], 10) || 0), size);
}

export function Collapse({
  timeout = 300,
  dimension: dimensionProp = 'height',
  getDimensionValue = defaultDimensionValue,
  onEnter,
  onEntering,
  onEntered,
  onExit,
  onExiting,
  ...props
}: CollapseProps) {
  const dimension = typeof dimensionProp === 'function' ? dimensionProp() : dimensionProp;
  const resize = (node: HTMLElement, value: string) => {
    node.style[dimension] = value;
  };

  return (
    <Transition
      {...props}
      timeout={timeout}
      enteringClassName={cn(MOVING[dimension], props.enteringClassName)}
      exitingClassName={cn(MOVING[dimension], props.exitingClassName)}
      exitedClassName={cn('hidden', props.exitedClassName)}
      onEnter={(node) => {
        resize(node, '0px');
        onEnter?.(node);
      }}
      onEntering={(node) => {
        reflow(node);
        resize(node, `${node[DIMENSIONS[dimension].scroll]}px`);
        onEntering?.(node);
      }}
      onEntered={(node) => {
        resize(node, 'auto');
        onEntered?.(node);
      }}
      onExit={(node) => {
        resize(node, `${getDimensionValue(dimension, node)}px`);
        onExit?.(node);
      }}
      onExiting={(node) => {
        reflow(node);
        resize(node, '0px');
        onExiting?.(node);
      }}
    />
  );
}
