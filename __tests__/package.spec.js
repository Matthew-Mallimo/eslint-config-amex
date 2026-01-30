/*
 * Copyright (c) 2017 American Express Travel Related Services Company, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */

import path from 'path';
import util from 'util';
import { exec as execCallback } from 'child_process';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { jest } from '@jest/globals';

const require = createRequire(import.meta.url);
const packageJson = require('../package.json');

const exec = util.promisify(execCallback);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

jest.setTimeout(10000);

describe('package.json', () => {
  it('should not have peer dep warnings', async () => {
    expect.assertions(2);
    // ex:
    // npm ERR! peer dep missing: eslint@<2.3.0, required by babel-eslint@5.0.4
    const { stdout, stderr } = await exec('npm ls', {
      cwd: path.resolve(__dirname, '../'),
    });
    // if there are no complaints from npm, stdout is null
    expect(stdout || '').not.toMatch('peer dep missing');
    expect(stderr || '').not.toMatch('peer dep missing');
  });

  it('should have the same eslint version in devDependencies as in peerDependencies', () => {
    expect(packageJson.devDependencies.eslint).toEqual(packageJson.peerDependencies.eslint);
  });

  it('should be an ESM package', () => {
    expect(packageJson.type).toBe('module');
  });

  it('should have exports defined', () => {
    expect(packageJson.exports).toBeDefined();
    expect(packageJson.exports['.']).toBe('./index.js');
    expect(packageJson.exports['./test']).toBe('./test.js');
    expect(packageJson.exports['./prettier']).toBe('./prettier/index.js');
    expect(packageJson.exports['./prettier/test']).toBe('./prettier/test.js');
  });

  it('should require Node.js 18.18.0 or higher', () => {
    expect(packageJson.engines.node).toBe('>=18.18.0');
  });
});
