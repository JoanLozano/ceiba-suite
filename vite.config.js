import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

const resolvePath = (path) => fileURLToPath(new URL(path, import.meta.url));

const { dependencies = {}, peerDependencies = {} } = JSON.parse(
  readFileSync(resolvePath('./package.json'), 'utf8'),
);

// Lo que instala la aplicación no se empaqueta, incluidas sus subrutas (react/jsx-runtime).
const externalPackages = Object.keys({ ...dependencies, ...peerDependencies });
const isExternal = (id) =>
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

// Una entrada por componente para que `exports` pueda publicar `ceiba-suite/<Componente>`.
function componentEntries() {
  const root = resolvePath('./src/components');
  if (!existsSync(root)) return {};

  return Object.fromEntries(
    readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map(({ name }) => [`components/${name}/index`, `${root}/${name}/index.ts`]),
  );
}

// El CSS se publica tal cual: lo compila el Tailwind de la aplicación.
function publishCss() {
  return {
    name: 'ceiba-publish-css',
    generateBundle() {
      for (const fileName of ['theme.css', 'tokens/theme.css', 'tokens/motion.css']) {
        const source = readFileSync(resolvePath(`./src/${fileName}`), 'utf8');
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
  };
}

export default defineConfig({
  plugins: [publishCss()],
  resolve: { alias: { '@': resolvePath('./src') } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
  build: {
    target: ['chrome111', 'safari16.4', 'firefox128'],
    minify: false,
    lib: {
      entry: { index: resolvePath('./src/index.ts'), ...componentEntries() },
      formats: ['es'],
    },
    rolldownOptions: {
      external: isExternal,
      output: { entryFileNames: '[name].js', chunkFileNames: 'chunks/[name]-[hash].js' },
    },
  },
});
