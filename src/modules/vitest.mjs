import plugin from '@vitest/eslint-plugin';
import { mergeConfigs } from 'eslint-flat-config-utils';

import { globs } from '../utils/globs.mjs';
import { objectOrEmpty } from '../utils/objectOrEmpty.mjs';

/**
 * @param { import('../types').Options } options
 * @return { import('eslint').Linter.Config }
 */
function vitest(options = {}) {
  const overrides = objectOrEmpty(options.vitest?.overrides);

  /** @type { import('eslint/config').ConfigObject } */
  const vitestConfig = {
    name: 'vitest',
    files: globs.test,
    plugins: { vitest: plugin },
    languageOptions: {
      globals: {
        suite: 'writable',
        test: 'writable',
        describe: 'writable',
        it: 'writable',
        expectTypeOf: 'writable',
        assertType: 'writable',
        expect: 'writable',
        assert: 'writable',
        chai: 'writable',
        vitest: 'writable',
        vi: 'writable',
        beforeAll: 'writable',
        afterAll: 'writable',
        beforeEach: 'writable',
        afterEach: 'writable',
        onTestFailed: 'writable',
        onTestFinished: 'writable',
      },
    },
    rules: {
      'vitest/consistent-test-filename': 'off',
      'vitest/consistent-test-it': 'warn',
      'vitest/consistent-each-for': 'warn',
      'vitest/consistent-vitest-vi': 'warn',
      'vitest/expect-expect': 'warn',
      'vitest/hoisted-apis-on-top': 'warn',
      'vitest/max-expects': 'off',
      'vitest/max-nested-describe': 'off',
      'vitest/no-alias-methods': 'off',
      'vitest/no-commented-out-tests': 'warn',
      'vitest/no-conditional-expect': 'warn',
      'vitest/no-conditional-in-test': 'off',
      'vitest/no-conditional-tests': 'warn',
      'vitest/no-disabled-tests': 'warn',
      'vitest/no-duplicate-hooks': 'error',
      'vitest/no-focused-tests': 'warn',
      'vitest/no-hooks': 'off',
      'vitest/no-identical-title': 'error',
      'vitest/no-import-node-test': 'error',
      'vitest/no-importing-vitest-globals': 'off',
      'vitest/no-interpolation-in-snapshots': 'warn',
      'vitest/no-large-snapshots': 'warn',
      'vitest/no-mocks-import': 'warn',
      'vitest/no-restricted-matchers': 'warn',
      'vitest/no-restricted-vi-methods': 'warn',
      'vitest/no-standalone-expect': 'warn',
      'vitest/no-test-prefixes': 'warn',
      'vitest/no-test-return-statement': 'warn',
      'vitest/no-unneeded-async-expect-function': 'warn',
      'vitest/padding-around-after-all-blocks': 'off',
      'vitest/padding-around-after-each-blocks': 'off',
      'vitest/padding-around-all': 'off',
      'vitest/padding-around-before-all-blocks': 'off',
      'vitest/padding-around-before-each-blocks': 'off',
      'vitest/padding-around-describe-blocks': 'off',
      'vitest/padding-around-expect-groups': 'off',
      'vitest/padding-around-test-blocks': 'off',

      'vitest/prefer-called-once': 'warn',
      'vitest/prefer-called-exactly-once-with': 'off', // Overlaps with prefer-called-once and prefer-called-with
      'vitest/prefer-called-times': 'off',
      'vitest/prefer-called-with': 'warn',
      'vitest/prefer-comparison-matcher': 'warn',
      'vitest/prefer-expect-type-of': 'warn',
      'vitest/prefer-import-in-mock': 'warn',
      'vitest/prefer-describe-function-title': 'off',
      'vitest/prefer-each': 'warn',
      'vitest/prefer-equality-matcher': 'warn',
      'vitest/prefer-expect-assertions': 'off',
      'vitest/prefer-expect-resolves': 'warn',
      'vitest/prefer-hooks-in-order': 'warn',
      'vitest/prefer-hooks-on-top': 'warn',
      'vitest/prefer-importing-vitest-globals': 'off',
      'vitest/prefer-lowercase-title': 'off',
      'vitest/prefer-mock-promise-shorthand': 'warn',
      'vitest/prefer-mock-return-shorthand': 'warn',
      'vitest/prefer-snapshot-hint': 'warn',
      'vitest/prefer-spy-on': 'warn',
      'vitest/prefer-strict-boolean-matchers': 'off',
      'vitest/prefer-strict-equal': 'off',
      'vitest/prefer-to-be': 'warn',
      'vitest/prefer-to-be-falsy': 'off',
      'vitest/prefer-to-be-object': 'warn',
      'vitest/prefer-to-be-truthy': 'off',
      'vitest/prefer-to-contain': 'warn',
      'vitest/prefer-to-have-been-called-times': 'off',
      'vitest/prefer-to-have-length': 'warn',
      'vitest/prefer-todo': 'warn',
      'vitest/prefer-vi-mocked': 'warn',
      'vitest/require-hook': 'off',
      'vitest/require-awaited-expect-poll': 'error',
      'vitest/require-local-test-context-for-concurrent-snapshots': 'warn',
      'vitest/require-mock-type-parameters': 'off',
      'vitest/require-to-throw-message': 'warn',
      'vitest/require-test-timeout': 'off',
      'vitest/require-top-level-describe': 'off',
      'vitest/unbound-method': 'off', // Requires type information, covered by @typescript-eslint/unbound-method
      'vitest/valid-describe-callback': 'warn',
      'vitest/valid-expect': 'warn',
      'vitest/valid-expect-in-promise': 'warn',
      'vitest/valid-title': ['warn', { allowArguments: true }],
      'vitest/warn-todo': 'warn',
    },
  };

  return mergeConfigs(vitestConfig, overrides);
}

export default vitest;
