import { cn } from '../../utils/cn.js';
import { Transition, type TransitionProps } from './Transition.js';

export type FadeProps = TransitionProps;

const BASE = 'transition-opacity duration-300 ease-linear';
const SHOWN = 'opacity-100 pointer-events-auto';
const HIDDEN = 'opacity-0 pointer-events-none';

export function Fade({ timeout = 300, className, ...props }: FadeProps) {
  return (
    <Transition
      {...props}
      timeout={timeout}
      className={cn(BASE, className)}
      enteringClassName={cn(SHOWN, props.enteringClassName)}
      enteredClassName={cn(SHOWN, props.enteredClassName)}
      exitingClassName={cn(HIDDEN, props.exitingClassName)}
      // `invisible` saca el contenido oculto del foco y de los lectores de pantalla.
      exitedClassName={cn(HIDDEN, 'invisible', props.exitedClassName)}
    />
  );
}
