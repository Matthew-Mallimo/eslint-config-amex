/*
 * Copyright (c) 2020 American Express Travel Related Services Company, Inc.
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

describe('unicorn rules (merged into index.js)', () => {
  it('should have unicorn rules defined in the main config', async () => {
    const config = await import('../index.js');
    const mainConfig = config.default.find((c) => c.name === 'eslint-config-amex/base');
    expect(mainConfig).toBeDefined();
    expect(mainConfig.rules).toBeDefined();

    // Check for updated unicorn rules (renamed from v47 to v56)
    expect(mainConfig.rules['unicorn/no-instanceof-array']).toBe('error');
    expect(mainConfig.rules['unicorn/prefer-keyboard-event-key']).toBe('error');
    expect(mainConfig.rules['unicorn/prefer-dom-node-append']).toBe('error');
    expect(mainConfig.rules['unicorn/prefer-dom-node-remove']).toBe('error');

    // Check for newly enabled rules
    expect(mainConfig.rules['unicorn/prefer-array-flat-map']).toBe('error');
    expect(mainConfig.rules['unicorn/prefer-includes']).toBe('error');
    expect(mainConfig.rules['unicorn/prefer-string-replace-all']).toBe('error');
  });

  it('should not have removed/deprecated unicorn rules', async () => {
    const config = await import('../index.js');
    const mainConfig = config.default.find((c) => c.name === 'eslint-config-amex/base');

    // These rules were removed in unicorn v56
    expect(mainConfig.rules['unicorn/import-index']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-dataset']).toBeUndefined();
    expect(mainConfig.rules['unicorn/no-array-instanceof']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-event-key']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-node-append']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-node-remove']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-flat-map']).toBeUndefined();
    expect(mainConfig.rules['unicorn/prefer-replace-all']).toBeUndefined();
  });
});
