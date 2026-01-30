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

import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

import baseConfig from '../index.js';

/**
 * ESLint configuration with Prettier integration.
 * Extends the base eslint-config-amex configuration with Prettier formatting.
 */
export default [
  // Spread the base configuration
  ...baseConfig,

  // Prettier recommended configuration (includes eslint-config-prettier)
  eslintPluginPrettierRecommended,
];
