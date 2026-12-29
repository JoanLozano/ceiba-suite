import { useContext } from 'react';
import { CustomContext, type CustomValue } from './CustomContext.js';

export function useCustom(): CustomValue {
  return useContext(CustomContext);
}
