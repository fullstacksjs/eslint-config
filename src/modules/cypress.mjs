import { mergeConfigs } from 'eslint-flat-config-utils';
import plugin from 'eslint-plugin-cypress';

import { globs } from '../utils/globs.mjs';
import { objectOrEmpty } from '../utils/objectOrEmpty.mjs';

/**
 * @param { import('../types').Options } options
 * @return { import('eslint').Linter.Config }
 */
function cypress(options = {}) {
  const overrides = objectOrEmpty(options.cypress?.overrides);

  /** @type { import('eslint/config').ConfigObject } */
  const cypressConfig = {
    name: 'cypress',
    files: globs.e2e,
    plugins: { cypress: plugin },
    languageOptions: {
      globals: {
        ...plugin.configs.globals.languageOptions.globals,
      },
    },
    rules: {
      'cypress/assertion-before-screenshot': 'warn',
      'cypress/no-assigning-return-values': 'error',
      'cypress/no-and': 'off',
      'cypress/no-async-tests': 'error',
      'cypress/no-async-before': 'error',
      'cypress/no-debug': 'warn',
      'cypress/no-force': 'warn',
      'cypress/no-pause': 'error',
      'cypress/no-unnecessary-assertions': 'error',
      'cypress/no-unnecessary-waiting': 'error',
      'cypress/prefer-cypress-actions': 'error',
      'cypress/require-data-selectors': 'off',
      'cypress/unsafe-to-chain-command': 'error',
      'cypress/no-chained-get': 'error',
      '@typescript-eslint/no-namespace': 'off',
    },
  };

  return mergeConfigs(cypressConfig, overrides);
}

export default cypress;
