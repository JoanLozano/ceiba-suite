import { cn } from '../../utils/cn.js';
import { Transition, type TransitionProps } from './Transition.js';

export interface SlideProps extends TransitionProps {
  placement?: 'top' | 'right' | 'bottom' | 'left';
}

// En texto de derecha a izquierda, `left` y `right` se reflejan, igual que en RSuite.
const ENTER = {
  top: 'animate-slide-in-top',
  bottom: 'animate-slide-in-bottom',
  left: 'animate-slide-in-left rtl:animate-slide-in-right',
  right: 'animate-slide-in-right rtl:animate-slide-in-left',
};

const EXIT = {
  top: 'animate-slide-out-top',
  bottom: 'animate-slide-out-bottom',
  left: 'animate-slide-out-left rtl:animate-slide-out-right',
  right: 'animate-slide-out-right rtl:animate-slide-out-left',
};

export function Slide({ timeout = 300, placement = 'right', ...props }: SlideProps) {
  return (
    <Transition
      {...props}
      animation
      timeout={timeout}
      enteringClassName={cn(ENTER[placement], props.enteringClassName)}
      enteredClassName={cn(ENTER[placement], props.enteredClassName)}
      exitingClassName={cn(EXIT[placement], props.exitingClassName)}
      // Sin la animación de salida: su desplazamiento final causaría scroll horizontal.
      exitedClassName={cn('invisible', props.exitedClassName)}
    />
  );
}
