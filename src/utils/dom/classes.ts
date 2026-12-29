export function hasClass(target: Element, className: string): boolean {
  return !!className && target.classList.contains(className);
}

export function addClass(target: Element, className: string): Element {
  if (className) target.classList.add(className);

  return target;
}

export function removeClass(target: Element, className: string): Element {
  if (className) target.classList.remove(className);

  return target;
}

export function toggleClass(target: Element, className: string): Element {
  return hasClass(target, className)
    ? removeClass(target, className)
    : addClass(target, className);
}
