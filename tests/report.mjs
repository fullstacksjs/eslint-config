#!/usr/bin/env node

import { ESLint } from 'eslint';
import { join } from 'node:path';

const dirname = import.meta.dirname;
const files = ['./ts.ts', '../eslint.config.mjs', './test.spec.js', './e2e/test.e2e.js'];

const eslint = new ESLint();

for (const file of files) {
  // eslint-disable-next-line no-await-in-loop
  const [result] = await eslint.lintFiles(join(dirname, file));

  console.log(file, result.usedDeprecatedRules);
}
