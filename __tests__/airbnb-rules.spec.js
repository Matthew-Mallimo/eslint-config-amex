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

describe('configs/airbnb-rules.js', () => {
  it('should be importable and export rules', async () => {
    const airbnbRules = await import('../configs/airbnb-rules.js');
    expect(airbnbRules.default).toBeDefined();
    expect(typeof airbnbRules.default).toBe('object');
  });

  it('should export named rule categories', async () => {
    const airbnbRules = await import('../configs/airbnb-rules.js');
    expect(airbnbRules.bestPractices).toBeDefined();
    expect(airbnbRules.variables).toBeDefined();
    expect(airbnbRules.es6).toBeDefined();
    expect(airbnbRules.errors).toBeDefined();
    expect(airbnbRules.react).toBeDefined();
    expect(airbnbRules.reactJsx).toBeDefined();
    expect(airbnbRules.a11y).toBeDefined();
  });

  it('should contain key best practices rules', async () => {
    const { bestPractices } = await import('../configs/airbnb-rules.js');
    expect(bestPractices['array-callback-return']).toBeDefined();
    expect(bestPractices['block-scoped-var']).toBe('error');
    expect(bestPractices.curly).toBeDefined();
    expect(bestPractices.eqeqeq).toBeDefined();
    expect(bestPractices['no-eval']).toBe('error');
    expect(bestPractices['no-param-reassign']).toBeDefined();
  });

  it('should contain key variables rules', async () => {
    const { variables } = await import('../configs/airbnb-rules.js');
    expect(variables['no-shadow']).toBe('error');
    expect(variables['no-undef']).toBe('error');
    expect(variables['no-unused-vars']).toBeDefined();
    expect(variables['no-use-before-define']).toBeDefined();
  });

  it('should contain key ES6 rules', async () => {
    const { es6 } = await import('../configs/airbnb-rules.js');
    expect(es6['arrow-body-style']).toBeDefined();
    expect(es6['no-var']).toBe('error');
    expect(es6['prefer-const']).toBeDefined();
    expect(es6['prefer-template']).toBe('error');
  });

  it('should contain key React rules', async () => {
    const { react } = await import('../configs/airbnb-rules.js');
    expect(react['react/no-deprecated']).toBe('error');
    expect(react['react/prop-types']).toBeDefined();
    expect(react['react/self-closing-comp']).toBe('error');
  });

  it('should export confusingBrowserGlobals', async () => {
    const { confusingBrowserGlobals } = await import('../configs/airbnb-rules.js');
    expect(Array.isArray(confusingBrowserGlobals)).toBe(true);
    expect(confusingBrowserGlobals).toContain('event');
    expect(confusingBrowserGlobals).toContain('name');
    expect(confusingBrowserGlobals).toContain('status');
  });
});
