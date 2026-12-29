type StyledElement = Element & ElementCSSInlineStyle;

const hyphenate = (name: string) =>
  name.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^ms-/, '-ms-');

const camelize = (name: string) =>
  name.replace(/^-ms-/, 'ms-').replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

export function removeStyle(node: Element, keys: string | string[]): void {
  const { style } = node as StyledElement;

  for (const key of Array.isArray(keys) ? keys : [keys]) style.removeProperty(key);
}

export function addStyle(node: Element, property: string, value: string | number): void;
export function addStyle(node: Element, properties: Partial<Record<string, string | number>>): void;
export function addStyle(
  node: Element,
  property: string | Partial<Record<string, string | number>>,
  value?: string | number,
): void {
  if (typeof property === 'string' && value === undefined) throw new Error('value is undefined');

  const properties = typeof property === 'string' ? { [property]: value } : property;
  let css = '';

  for (const [name, entry] of Object.entries(properties)) {
    // Un valor vacío elimina la propiedad; el cero es un valor válido.
    if (!entry && entry !== 0) removeStyle(node, hyphenate(name));
    else css += `${hyphenate(name)}:${entry};`;
  }

  (node as StyledElement).style.cssText += `;${css}`;
}

export function getStyle(node: Element, property?: string): string | CSSStyleDeclaration {
  const { style } = node as StyledElement;
  if (!property) return style;

  const inline = style[camelize(property) as keyof CSSStyleDeclaration];
  if (inline) return inline as string;

  return getComputedStyle(node).getPropertyValue(hyphenate(property));
}
