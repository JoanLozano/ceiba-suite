import {
  cloneElement,
  isValidElement,
  useCallback,
  useRef,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefCallback,
} from 'react';
import { useSystemReducedMotion } from '../../hooks/useSystemReducedMotion.js';
import { useCustom } from '../../providers/useCustom.js';
import { cn } from '../../utils/cn.js';
import { useTransition, type TransitionEvents } from './useTransition.js';

type ChildProps = Record<string, unknown> & { className?: string; ref?: Ref<HTMLElement> };

export interface TransitionProps extends TransitionEvents {
  animation?: boolean;
  /** Si se omite, vale lo que diga `CustomProvider` o la preferencia del sistema. */
  reduceMotion?: boolean;
  children?: ((props: ChildProps, ref: RefCallback<HTMLElement>) => ReactNode) | ReactNode;
  className?: string;
  in?: boolean;
  unmountOnExit?: boolean;
  transitionAppear?: boolean;
  timeout?: number;
  exitedClassName?: string;
  exitingClassName?: string;
  enteredClassName?: string;
  enteringClassName?: string;
  ref?: Ref<HTMLElement>;
}

// Las variantes `rtl:` necesitan su propio apagado.
const NO_MOTION = 'transition-none animate-none rtl:animate-none';

function assignRef(ref: Ref<HTMLElement> | undefined, node: HTMLElement | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

function useIsMotionReduced(reduceMotion: boolean | undefined) {
  const provided = useCustom().reduceMotion;
  const system = useSystemReducedMotion();

  return reduceMotion ?? provided ?? system;
}

/** Deja el nodo en `nodeRef` sin perder el `ref` del hijo ni el del componente. */
function useNodeRef(children: TransitionProps['children'], ref: Ref<HTMLElement> | undefined) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const childRef = isValidElement<ChildProps>(children) ? children.props.ref : undefined;
  const mergedRef = useCallback(
    (node: HTMLElement | null) => {
      nodeRef.current = node;
      assignRef(childRef, node);
      assignRef(ref, node);
    },
    [childRef, ref],
  );

  return [nodeRef, mergedRef] as const;
}

function renderChild(
  children: TransitionProps['children'],
  { className, ...props }: ChildProps,
  ref: RefCallback<HTMLElement>,
  stateClassName: string,
) {
  if (typeof children === 'function') {
    return children({ ...props, className: cn(className, stateClassName) }, ref);
  }
  const child = children as ReactElement<ChildProps>;

  return cloneElement(child, {
    ...props,
    ref,
    className: cn(className, child.props.className, stateClassName),
  });
}

export function Transition({
  animation = false,
  reduceMotion,
  children,
  className,
  in: isIn = false,
  unmountOnExit = false,
  transitionAppear = false,
  timeout = 1000,
  exitedClassName,
  exitingClassName,
  enteredClassName,
  enteringClassName,
  ref,
  onEnter,
  onEntering,
  onEntered,
  onExit,
  onExiting,
  onExited,
  ...rest
}: TransitionProps) {
  const isReduced = useIsMotionReduced(reduceMotion);
  const [nodeRef, mergedRef] = useNodeRef(children, ref);
  const events = { onEnter, onEntering, onEntered, onExit, onExiting, onExited };
  const options = { isIn, unmountOnExit, transitionAppear, timeout, animation, isReduced, events };
  const status = useTransition(nodeRef, options);

  if (status === 'unmounted') return null;

  const stateClasses = {
    exited: exitedClassName,
    entering: enteringClassName,
    entered: enteredClassName,
    exiting: exitingClassName,
  };
  const stateClassName = cn(stateClasses[status], isReduced && NO_MOTION);

  return renderChild(children, { ...rest, className }, mergedRef, stateClassName);
}
