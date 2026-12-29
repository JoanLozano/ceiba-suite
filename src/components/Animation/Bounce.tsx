import { cn } from '../../utils/cn.js';
import { Transition, type TransitionProps } from './Transition.js';

export type BounceProps = TransitionProps;

const ENTER = 'animate-bounce-in';
const EXIT = 'animate-bounce-out';

export function Bounce({ timeout = 300, ...props }: BounceProps) {
  return (
    <Transition
      {...props}
      animation
      timeout={timeout}
      enteringClassName={cn(ENTER, props.enteringClassName)}
      enteredClassName={cn(ENTER, props.enteredClassName)}
      exitingClassName={cn(EXIT, props.exitingClassName)}
      exitedClassName={cn('invisible', props.exitedClassName)}
    />
  );
}
