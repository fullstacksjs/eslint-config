import { defineConfig } from './src/index.mjs';

export default defineConfig(
  {
    ignores: ['cjs/'],
    base: true,
    stylistic: true,
    promise: true,
    test: true,
    node: true,
    strict: true,
    import: { extensions: 'always' },
    jest: true,
    vitest: true,
    next: false,
    cypress: true,
    react: true,
    storybook: true,
    prettier: false,
    typescript: {
      projectService: {
        allowDefaultProject: ['src/types/index.d.ts', 'src/types/modules/*.d.ts', 'fixtures/ts.ts'],
      },
    },
    tailwind: false,
    regex: true,
    settings: {
      jest: { version: 30 },
    },
    rules: {
      'max-lines-per-function': 'off',
      'complexity': 'off',
    },
  },
  {
    files: ['fixtures/**/*.js', 'fixtures/**/*.ts'],
    rules: {
      'no-console': 'off',
    },
  },
);
