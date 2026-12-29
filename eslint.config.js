import path from 'node:path';
import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

// Qué capas puede importar cada capa (docs/arquitectura.md).
const LAYERS = {
  components: ['components', 'hooks', 'primitives', 'providers', 'locales', 'utils'],
  providers: ['providers', 'hooks', 'locales', 'utils'],
  hooks: ['hooks', 'utils'],
  primitives: ['primitives', 'utils'],
  locales: ['locales'],
  utils: ['utils'],
};

const layerElements = Object.keys(LAYERS).map((type) => ({ type, pattern: `src/${type}` }));

const layerPolicies = Object.entries(LAYERS).map(([type, allowed]) => ({
  from: { element: { type } },
  allow: { to: { element: { types: allowed } } },
}));

export default defineConfig(
  globalIgnores(['dist', 'coverage']),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    rules: {
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 10],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react', importNames: ['forwardRef'], message: 'En React 19, `ref` es una prop.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'boundaries/elements': layerElements,
      'import/resolver': { [path.join(import.meta.dirname, 'eslint.resolver.js')]: {} },
    },
    rules: {
      'boundaries/dependencies': ['error', { default: 'disallow', policies: layerPolicies }],
    },
  },
);
