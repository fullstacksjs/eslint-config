import { mergeConfigs } from 'eslint-flat-config-utils';
import plugin from 'eslint-plugin-n';

import { strict } from '../utils/conditions.mjs';
import { objectOrEmpty } from '../utils/objectOrEmpty.mjs';

/**
 * @param { import('../types').Options } options
 * @return { import('eslint').Linter.Config }
 */
function node(options = {}) {
  const overrides = objectOrEmpty(options.node?.overrides);

  /** @type { import('eslint/config').ConfigObject } */
  const nodeConfig = {
    name: 'node',
    plugins: { n: plugin },
    rules: {
      'n/callback-return': 'off',
      'n/exports-style': ['error', 'module.exports', { allowBatchAssign: false }],
      'n/global-require': 'warn',
      'n/handle-callback-err': 'warn',
      'n/hashbang': 'off', // Cannot ignore other files
      'n/no-callback-literal': 'off',
      'n/no-deprecated-api': 'error',
      'n/no-exports-assign': 'error',
      'n/no-mixed-requires': 'warn',
      'n/no-new-require': 'error',
      'n/no-path-concat': 'error',
      'n/no-process-env': 'error',
      'n/no-process-exit': 'off',
      'n/no-restricted-import': 'off',
      'n/no-restricted-require': 'off',
      'n/no-sync': strict(options, 'warn'),
      'n/no-top-level-await': 'off',
      'n/no-unpublished-bin': 'warn',
      'n/no-unpublished-import': 'off',
      'n/no-unpublished-require': 'warn',
      'n/no-unsupported-features/es-builtins': 'off', // Nice but not a general rule
      'n/no-unsupported-features/es-syntax': 'off', // Nice but not a general rule
      'n/no-unsupported-features/node-builtins': 'off', // Nice but not a general rule
      'n/prefer-global/buffer': 'warn',
      'n/prefer-global/console': 'warn',
      'n/prefer-global/crypto': 'warn',
      'n/prefer-global/text-decoder': 'warn',
      'n/prefer-global/text-encoder': 'warn',
      'n/prefer-global/timers': 'warn',
      'n/prefer-global/url-search-params': 'warn',
      'n/prefer-global/url': 'warn',
      'n/prefer-import/assert-strict': 'warn',
      'n/prefer-node-protocol': 'warn',
      'n/prefer-process-get-builtin-module': 'warn',
      'n/prefer-promises/dns': 'warn',
      'n/prefer-promises/fs': 'warn',
      'n/process-exit-as-throw': 'error',
      'n/require-child-process-timeout': 'error',

      // Disabled
      'n/prefer-global/process': 'off',
      'n/file-extension-in-import': 'off',
      'n/no-extraneous-import': 'off',
      'n/no-extraneous-require': 'off',
      'n/no-missing-import': 'off',
      'n/no-missing-require': 'off',
    },
  };

  return mergeConfigs(nodeConfig, overrides);
}

export default node;
