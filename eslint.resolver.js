import path from 'node:path';
import ts from 'typescript';

// El resolvedor por defecto no sigue `./x.js` hasta `x.ts` ni el alias `@/`, y un import sin
// resolver se salta la regla de capas. Se resuelve igual que TypeScript, con `tsconfig.json`.
const root = import.meta.dirname;
const { config } = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);

export const interfaceVersion = 2;

export function resolve(source, file) {
  const { resolvedModule } = ts.resolveModuleName(source, file, options, ts.sys);

  return resolvedModule
    ? { found: true, path: path.resolve(resolvedModule.resolvedFileName) }
    : { found: false };
}
