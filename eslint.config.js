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

import globals from 'globals';
import jestPlugin from 'eslint-plugin-jest';
import jestDomPlugin from 'eslint-plugin-jest-dom';

import baseConfig from './index.js';

export default [
  // Project-specific ignores (must be first)
  {
    ignores: [
      'node_modules/**',
      'coverage/**',
      'test-results/**',
      'MIGRATION.md',
    ],
  },

  // Base config for all files
  ...baseConfig,

  // Test files configuration
  {
    files: ['__tests__/**/*.js'],
    ...jestPlugin.configs['flat/recommended'],
  },
  {
    files: ['__tests__/**/*.js'],
    ...jestDomPlugin.configs['flat/recommended'],
  },
  {
    files: ['__tests__/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
        jest: true,
      },
    },
    rules: {
      // the way jest mocking works sometimes requires requiring within scope of each test
      'global-require': 'warn',
      // Relax some rules for test files
      'import-x/no-extraneous-dependencies': 'off',
    },
  },
];
