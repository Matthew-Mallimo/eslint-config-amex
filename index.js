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

import js from '@eslint/js';
import globals from 'globals';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import importXPlugin from 'eslint-plugin-import-x';
import unicornPlugin from 'eslint-plugin-unicorn';
import markdownPlugin from 'eslint-plugin-markdown';
import eslintCommentsPlugin from '@eslint-community/eslint-plugin-eslint-comments';
import inclusiveLanguagePlugin from 'eslint-plugin-inclusive-language';
import youDontNeedLodashPlugin from 'eslint-plugin-you-dont-need-lodash-underscore';
import { fixupPluginRules } from '@eslint/compat';

import airbnbRules from './configs/airbnb-rules.js';

const forbiddenModules = [
  // want to restrict create-react-class usage within our modules
  'create-react-class',
  // want to prevent incorrect imports of moment
  { name: 'moment/moment', message: "Import only from 'moment' instead." },
];

/**
 * Unicorn rules - updated for v56+
 * Rule renames and removals from v47 -> v56:
 * - unicorn/import-index: REMOVED
 * - unicorn/no-array-instanceof -> unicorn/no-instanceof-array
 * - unicorn/prefer-event-key -> unicorn/prefer-keyboard-event-key
 * - unicorn/prefer-dataset: REMOVED
 * - unicorn/prefer-node-append -> unicorn/prefer-dom-node-append
 * - unicorn/prefer-node-remove -> unicorn/prefer-dom-node-remove
 * - unicorn/prefer-flat-map -> unicorn/prefer-array-flat-map (now enabled)
 * - unicorn/prefer-replace-all -> unicorn/prefer-string-replace-all (now enabled)
 * - unicorn/prefer-includes: now enabled (IE no longer supported)
 */
const unicornRules = {
  // Improve regexes by making them shorter, consistent, and safer
  'unicorn/better-regex': 'error',

  // Enforce passing a message value when throwing a built-in error
  'unicorn/error-message': 'error',

  // Require escape sequences to use uppercase values
  'unicorn/escape-case': 'error',

  // Add expiration conditions to TODO comments
  'unicorn/expiring-todo-comments': 'error',

  // Enforce explicitly comparing the length property of a value
  'unicorn/explicit-length-check': 'error',

  // Enforce the use of new for all builtins, except String, Number and Boolean
  'unicorn/new-for-builtins': 'error',

  // Enforce specifying rules to disable in eslint-disable comments
  'unicorn/no-abusive-eslint-disable': 'error',

  // Require Array.isArray() instead of instanceof Array (renamed from no-array-instanceof)
  'unicorn/no-instanceof-array': 'error',

  // Do not use leading/trailing space between console.log parameters
  'unicorn/no-console-spaces': 'error',

  // Do not use a for loop that can be replaced with a for-of loop
  'unicorn/no-for-loop': 'error',

  // Enforce the use of Unicode escapes instead of hexadecimal escapes
  'unicorn/no-hex-escape': 'error',

  // Disallow identifiers starting with new or class
  'unicorn/no-keyword-prefix': 'off',

  // Disallow nested ternary expressions
  'unicorn/no-nested-ternary': 'error',
  // Improved by 'unicorn/no-nested-ternary'
  'no-nested-ternary': 'off',

  // Enforce the use of Buffer.from() and Buffer.alloc() instead of the deprecated new Buffer()
  'unicorn/no-new-buffer': 'error',

  // Disallow process.exit()
  'unicorn/no-process-exit': 'error',

  // Uses safe-regex to disallow potentially catastrophic exponential-time regular expressions
  'unicorn/no-unsafe-regex': 'error',

  // Disallow number literals with zero fractions or dangling dots
  'unicorn/no-zero-fractions': 'error',

  // Enforce proper case for numeric literals
  'unicorn/number-literal-case': 'error',

  // Prefer .addEventListener() and .removeEventListener() over on-functions
  'unicorn/prefer-add-event-listener': 'error',

  // Prefer KeyboardEvent#key over KeyboardEvent#keyCode (renamed from prefer-event-key)
  'unicorn/prefer-keyboard-event-key': 'error',

  // Prefer .flatMap() over .map().flat() (renamed from prefer-flat-map, now enabled for Node 12+)
  'unicorn/prefer-array-flat-map': 'error',

  // Prefer .includes() over .indexOf() (now enabled - IE no longer supported)
  'unicorn/prefer-includes': 'error',

  // Prefer modern DOM APIs
  'unicorn/prefer-modern-dom-apis': 'error',

  // Prefer negative index over .length - index
  'unicorn/prefer-negative-index': 'error',

  // Prefer Node#append() over Node#appendChild() (renamed from prefer-node-append)
  'unicorn/prefer-dom-node-append': 'error',

  // Prefer childNode.remove() over parentNode.removeChild() (renamed from prefer-node-remove)
  'unicorn/prefer-dom-node-remove': 'error',

  // Prefer Number static properties over global ones
  'unicorn/prefer-number-properties': 'error',

  // Prefer .querySelector() over .getElementById()
  'unicorn/prefer-query-selector': 'error',

  // Prefer Reflect.apply() over Function#apply()
  'unicorn/prefer-reflect-apply': 'error',

  // Prefer String#replaceAll() over regex with global flag (renamed, now enabled for Node 15+)
  'unicorn/prefer-string-replace-all': 'error',

  // Prefer the spread operator over Array.from()
  'unicorn/prefer-spread': 'error',

  // Prefer String#startsWith() & String#endsWith()
  'unicorn/prefer-starts-ends-with': 'error',

  // Prefer String#slice() over String#substr() and String#substring()
  'unicorn/prefer-string-slice': 'error',

  // Prefer .textContent over .innerText
  'unicorn/prefer-text-content': 'error',

  // Prefer String#trimStart() / String#trimEnd() over trimLeft() / trimRight()
  'unicorn/prefer-trim-start-end': 'error',

  // Enforce throwing TypeError in type checking conditions
  'unicorn/prefer-type-error': 'error',

  // Require new when throwing an error
  'unicorn/throw-new-error': 'error',
};

/**
 * Import-x rules (replacing eslint-plugin-import)
 */
const importRules = {
  // Ensure imports point to a file/module that can be resolved
  'import-x/no-unresolved': ['error', { commonjs: true, caseSensitive: true }],

  // Ensure named imports correspond to a named export in the remote file
  'import-x/named': 'error',

  // Ensure a default export is present, given a default import
  'import-x/default': 'off',

  // Ensure imported namespaces contain dereferenced properties as they are dereferenced
  'import-x/namespace': 'off',

  // Forbid require() calls with expressions
  'import-x/no-dynamic-require': 'error',

  // Prevent importing the submodules of other modules
  'import-x/no-internal-modules': 'off',

  // Forbid webpack loader syntax in imports
  'import-x/no-webpack-loader-syntax': 'error',

  // Forbid a module from importing itself
  'import-x/no-self-import': 'error',

  // Forbid cyclical dependencies between modules
  'import-x/no-cycle': ['error', { maxDepth: '∞' }],

  // Ensures that there are no useless path segments
  'import-x/no-useless-path-segments': ['error', { commonjs: true }],

  // Forbid importing modules from parent directories
  'import-x/no-relative-parent-imports': 'off',

  // Ensure all imports appear before other statements
  'import-x/first': 'error',

  // Ensure all exports appear after other statements
  'import-x/exports-last': 'off',

  // Report repeated import of the same module in multiple places
  'import-x/no-duplicates': 'error',

  // Forbid namespace (a.k.a. "wildcard" *) imports
  'import-x/no-namespace': 'off',

  // Ensure consistent use of file extension within the import path
  // ESM requires extensions, so we now require them for js/mjs/jsx
  'import-x/extensions': ['error', 'ignorePackages', {
    js: 'always',
    mjs: 'always',
    jsx: 'always',
  }],

  // Enforce a convention in module import order
  'import-x/order': ['error', {
    groups: [['builtin', 'external', 'internal']],
  }],

  // Require a newline after the last import/require in a group
  'import-x/newline-after-import': 'error',

  // Forbid unassigned imports
  'import-x/no-unassigned-import': 'off',

  // Forbid named default exports
  'import-x/no-named-default': 'error',

  // Reports if a module's default export is unnamed
  'import-x/no-anonymous-default-export': ['error', {
    allowArray: true,
    allowLiteral: true,
    allowObject: true,
  }],

  // Prefer named exports to be grouped together in a single export declaration
  'import-x/group-exports': 'off',

  // Forbid default exports
  'import-x/no-default-export': 'off',

  // Forbid named exports
  'import-x/no-named-export': 'off',

  // Forbid AMD require and define calls
  'import-x/no-amd': 'error',

  // Forbid CommonJS require calls and module.exports or exports.*
  'import-x/no-commonjs': 'off',

  // Forbid Node.js builtin modules
  'import-x/no-nodejs-modules': 'off',

  // Forbid the use of extraneous packages
  'import-x/no-extraneous-dependencies': ['error', {
    devDependencies: [
      // base list from airbnb config + typescript extensions
      'test/**', // tape, common npm pattern
      'tests/**', // also common npm pattern
      'spec/**', // mocha, rspec-like pattern
      '**/__tests__/**', // jest pattern
      '**/__mocks__/**', // jest pattern
      'test.{js,jsx,ts,tsx}', // repos with a single test file
      'test-*.{js,jsx,ts,tsx}', // repos with multiple top-level test files
      '**/*{.,_}{test,spec}.{js,jsx,ts,tsx}', // tests where the extension or filename suffix denotes that it is a test
      '**/jest.config.js', // jest config
      '**/jest.setup.js', // jest setup
      '**/vue.config.js', // vue-cli config
      '**/webpack.config.js', // webpack config
      '**/webpack.config.*.js', // webpack config
      '**/rollup.config.js', // rollup config
      '**/rollup.config.*.js', // rollup config
      '**/gulpfile.js', // gulp config
      '**/gulpfile.*.js', // gulp config
      '**/Gruntfile{,.js}', // grunt config
      '**/protractor.conf.js', // protractor config
      '**/protractor.conf.*.js', // protractor config
      // additional paths used only in development
      'dev.*.js', // developer config
      'mock{,s}/**', // parrot mocks
      '**/vite.config.{ts,js}', // vite config
      '**/vitest.config.{ts,js}', // vitest config
      '**/eslint.config.{js,mjs,cjs}', // eslint flat config
    ],
    optionalDependencies: false,
  }],

  // Forbid the use of mutable exports with var or let
  'import-x/no-mutable-exports': 'error',

  // Report potentially ambiguous parse goal
  'import-x/unambiguous': 'off',

  // Report modules without exports or individual exports not being statically imported
  'import-x/no-unused-modules': 'off',

  // Forbid import of modules using absolute paths
  'import-x/no-absolute-path': 'error',

  // Prefer default export when module exports a single name
  'import-x/prefer-default-export': 'off',

  // Forbid empty named import blocks
  'import-x/no-empty-named-blocks': 'error',
};

/**
 * Main eslint-config-amex configuration
 */
export default [
  // Base recommended rules from ESLint
  js.configs.recommended,

  // React recommended configuration
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],

  // JSX accessibility recommended configuration
  jsxA11yPlugin.flatConfigs.recommended,

  // Import-x recommended configuration
  importXPlugin.flatConfigs.recommended,

  // Main configuration
  {
    name: 'eslint-config-amex/base',
    files: ['**/*.{js,jsx,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      'eslint-comments': eslintCommentsPlugin,
      'inclusive-language': fixupPluginRules(inclusiveLanguagePlugin),
      'you-dont-need-lodash-underscore': fixupPluginRules(youDontNeedLodashPlugin),
      unicorn: unicornPlugin,
      'react-hooks': reactHooksPlugin,
    },
    settings: {
      // React version detection
      react: {
        version: 'detect',
      },
      // the src folder can be used as the resource root for imports
      'import-x/resolver': {
        node: {
          paths: ['src'],
          extensions: ['.js', '.jsx', '.mjs', '.cjs'],
        },
      },
    },
    rules: {
      // Spread Airbnb base rules
      ...airbnbRules,

      // Spread Unicorn rules
      ...unicornRules,

      // Spread Import rules
      ...importRules,

      // ESLint comments rules
      'eslint-comments/require-description': ['error', { ignore: ['eslint-enable'] }],
      'eslint-comments/no-unused-disable': 'error',
      'eslint-comments/disable-enable-pair': ['error', { allowWholeFile: true }],
      'eslint-comments/no-aggregating-enable': 'error',
      'eslint-comments/no-duplicate-disable': 'error',
      'eslint-comments/no-unlimited-disable': 'error',

      // React hooks rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // eslint-config-amex custom rules

      // Simplifies code and reduces bugs
      'no-lonely-if': 'error',

      // Reduces careless typo mistakes (already in airbnb but with specific value)
      'no-return-assign': ['error', 'always'],

      // Spreading is better than complex Object.assign
      'prefer-object-spread': 'error',

      // This catches typos that end up being bitwise operators
      'no-bitwise': 'error',

      // Require true to be set as the value to help future-proof our code
      'react/jsx-boolean-value': ['error', 'always'],

      // Expand the acceptable boolean names
      'react/boolean-prop-naming': [
        'error',
        {
          propTypeNames: ['bool', 'mutuallyExclusiveTrueProps'],
          rule: '^((is|has|can|show|hide|should)[A-Z]([A-Za-z0-9]?)+|(show|hide))',
        },
      ],

      // airbnb defaults to a maximum cyclomatic complexity of 11
      complexity: ['error'],

      // Allow Link component with "to" attribute
      'jsx-a11y/anchor-is-valid': ['error', {
        components: ['Link'],
        specialLink: ['to'],
      }],

      // Nesting controls inside of label has poor support in assistive technologies
      'jsx-a11y/label-has-associated-control': ['error', {
        assert: 'htmlFor',
      }],

      // restrict certain modules from being used
      'no-restricted-imports': ['error', { paths: forbiddenModules }],

      // Functions that take many positional arguments should use named arguments
      'max-params': ['error', 3],

      // Don't enforce specific function type for components
      'react/function-component-definition': 'off',

      // File with one export should be no different than a file with two exports
      'import-x/prefer-default-export': 'off',

      // React fragment syntax requires Babel 7.x
      'react/jsx-fragments': 'off',

      // Disabling until jsx-one-expression-per-line issue is resolved
      'react/jsx-one-expression-per-line': 'off',

      // Reduces unnecessary boilerplate of explicitly setting props to undefined
      'react/require-default-props': 'off',

      // encourage the use of inclusive language
      /* eslint-disable inclusive-language/use-inclusive-words -- The following config lists noninclusive words: */
      'inclusive-language/use-inclusive-words': [
        'warn',
        {
          words: [
            {
              word: 'blacklist',
              suggestions: ['blocklist', 'denylist', 'deny', 'block', 'unapproved'],
            },
            {
              word: 'whitelist',
              suggestions: ['allowlist', 'passlist', 'allow', 'permit', 'approved'],
            },
            {
              word: 'master',
              suggestions: ['main', 'primary', 'host', 'leader'],
            },
            {
              word: 'slave',
              suggestions: ['secondary', 'replica', 'client', 'follower'],
            },
          ],
          lintStrings: true,
        },
      ],
      /* eslint-enable inclusive-language/use-inclusive-words -- Check for noninclusive words */

      // Use native JS instead of lodash
      ...youDontNeedLodashPlugin.configs.compatible.rules,
    },
  },

  // Markdown support configuration
  {
    name: 'eslint-config-amex/markdown',
    files: ['**/*.{md,mkdn,mdown,markdown}'],
    plugins: {
      markdown: markdownPlugin,
    },
    processor: 'markdown/markdown',
  },

  // Markdown code blocks configuration
  {
    name: 'eslint-config-amex/markdown-codeblocks',
    files: ['**/*.{md,mkdn,mdown,markdown}/*.{js,javascript,jsx,node}'],
    rules: {
      'no-unused-expressions': 'off',
      'no-unused-vars': 'off',
      'no-undef': 'off',
      'react/jsx-no-undef': 'off',
      'import-x/extensions': 'off',
      'import-x/no-unresolved': 'off',
      'import-x/prefer-default-export': 'off',
      'import-x/no-extraneous-dependencies': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-filename-extension': 'off',
      'react/prop-types': 'off',
      'react/require-default-props': 'off',
    },
  },
];
