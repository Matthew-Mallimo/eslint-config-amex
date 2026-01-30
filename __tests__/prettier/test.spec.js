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

describe('prettier/test.js', () => {
  it('should be importable and export a flat config array', async () => {
    const config = await import('../../prettier/test.js');
    expect(config.default).toBeDefined();
    expect(Array.isArray(config.default)).toBe(true);
    expect(config.default.length).toBeGreaterThan(0);
  });

  it('should have test-specific configuration', async () => {
    const config = await import('../../prettier/test.js');
    const testConfig = config.default.find((c) => c.name === 'eslint-config-amex/prettier/test');
    expect(testConfig).toBeDefined();
    expect(testConfig.rules).toBeDefined();
    expect(testConfig.rules['jest/no-disabled-tests']).toBe('error');
  });
});
