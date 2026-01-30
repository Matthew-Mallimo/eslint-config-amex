# Migration Guide: eslint-config-amex v16 to v17

This guide walks you through upgrading from eslint-config-amex v16 (ESLint 8, eslintrc format) to v17 (ESLint 9, flat config format).

## Table of Contents

- [Prerequisites](#prerequisites)
- [Step 1: Update Node.js](#step-1-update-nodejs)
- [Step 2: Update Dependencies](#step-2-update-dependencies)
- [Step 3: Convert Configuration File](#step-3-convert-configuration-file)
- [Step 4: Migrate Ignore Patterns](#step-4-migrate-ignore-patterns)
- [Step 5: Update Scripts](#step-5-update-scripts)
- [Breaking Changes](#breaking-changes)
- [Common Migration Scenarios](#common-migration-scenarios)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before migrating, ensure you have:

- Node.js 18.18.0 or higher
- npm 7+ or yarn 1.22+

## Step 1: Update Node.js

eslint-config-amex v17 requires Node.js 18.18.0 or higher.

```bash
# Check your Node.js version
node --version

# If below 18.18.0, update Node.js
# Using nvm:
nvm install 18
nvm use 18
```

## Step 2: Update Dependencies

### 2.1 Update package.json

```bash
# Update eslint-config-amex and eslint
npm install eslint-config-amex@^17.0.0 eslint@^9.0.0 --save-dev
```

### 2.2 Update peer dependencies (if using test config)

```bash
# For test configuration
npm install eslint-plugin-jest@^28.0.0 eslint-plugin-jest-dom@^5.0.0 --save-dev
```

### 2.3 Update peer dependencies (if using prettier config)

```bash
# For prettier configuration
npm install eslint-plugin-prettier@^5.0.0 prettier@^3.0.0 --save-dev
```

## Step 3: Convert Configuration File

ESLint 9 uses a new "flat config" format. You must convert your configuration file.

### 3.1 Rename the config file

```bash
# If you have .eslintrc.js
mv .eslintrc.js eslint.config.js

# If you have .eslintrc.json or .eslintrc
rm .eslintrc.json  # or .eslintrc
touch eslint.config.js
```

### 3.2 Update the configuration syntax

**Before (eslintrc format - `.eslintrc.js`):**

```javascript
module.exports = {
  extends: ['eslint-config-amex'],
  rules: {
    // your custom rules
  },
};
```

**After (flat config format - `eslint.config.js`):**

```javascript
import amexConfig from 'eslint-config-amex';

export default [
  ...amexConfig,
  {
    rules: {
      // your custom rules
    },
  },
];
```

### 3.3 Configuration variants

#### Base configuration

```javascript
// eslint.config.js
import amexConfig from 'eslint-config-amex';

export default [...amexConfig];
```

#### Test configuration (with Jest)

```javascript
// eslint.config.js
import amexTestConfig from 'eslint-config-amex/test';

export default [...amexTestConfig];
```

#### Prettier configuration

```javascript
// eslint.config.js
import amexPrettierConfig from 'eslint-config-amex/prettier';

export default [...amexPrettierConfig];
```

#### Prettier + Test configuration

```javascript
// eslint.config.js
import amexPrettierTestConfig from 'eslint-config-amex/prettier/test';

export default [...amexPrettierTestConfig];
```

#### Combined configuration with custom rules

```javascript
// eslint.config.js
import amexConfig from 'eslint-config-amex';
import amexTestConfig from 'eslint-config-amex/test';

export default [
  ...amexConfig,

  // Test files override
  {
    files: ['**/*.test.js', '**/*.spec.js', '**/__tests__/**/*.js'],
    ...amexTestConfig.find((c) => c.name === 'eslint-config-amex/test'),
  },

  // Your custom rules
  {
    rules: {
      'no-console': 'warn',
    },
  },
];
```

## Step 4: Migrate Ignore Patterns

### 4.1 Remove .eslintignore file

The `.eslintignore` file is no longer supported. Move ignore patterns to your config.

```bash
rm .eslintignore
```

### 4.2 Add ignores to eslint.config.js

**Before (`.eslintignore`):**

```
node_modules
dist
coverage
*.min.js
```

**After (`eslint.config.js`):**

```javascript
import amexConfig from 'eslint-config-amex';

export default [
  // Ignores must be first or in a standalone object
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      '**/*.min.js',
    ],
  },
  ...amexConfig,
];
```

## Step 5: Update Scripts

### 5.1 Update package.json scripts

ESLint 9 scripts work the same way, but ensure you're not using deprecated flags.

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

### 5.2 Remove deprecated CLI flags

These flags are no longer needed or supported:

- `--ext` - File extensions are now configured in the config file
- `--rulesdir` - Use plugins instead
- `--ignore-path` - Use `ignores` in config

---

## Breaking Changes

### Node.js Version

- **Minimum version**: Node.js 18.18.0 (was 12.0.0)

### ESLint Version

- **Required version**: ESLint 9.x (was 8.x)

### Configuration Format

- **Format**: Flat config only (eslintrc is not supported)
- **File name**: `eslint.config.js` (not `.eslintrc.*`)
- **Syntax**: ESM exports (not CommonJS `module.exports`)

### Removed Dependencies

- `eslint-config-airbnb` - Rules have been ported directly
- `eslint-plugin-import` - Replaced with `eslint-plugin-import-x`
- `eslint-plugin-eslint-comments` - Replaced with `@eslint-community/eslint-plugin-eslint-comments`
- `@babel/eslint-parser` - No longer required by default

### Rule Changes

#### Import rules renamed

All `import/` rules are now `import-x/`:

```javascript
// Before
'import/no-unresolved': 'error'

// After
'import-x/no-unresolved': 'error'
```

#### File extensions now required

ESM requires file extensions in imports. The `import-x/extensions` rule now enforces `.js` extensions:

```javascript
// Before (allowed)
import foo from './foo';

// After (required)
import foo from './foo.js';
```

#### Unicorn rules renamed

| Old Rule | New Rule |
|----------|----------|
| `unicorn/no-array-instanceof` | `unicorn/no-instanceof-array` |
| `unicorn/prefer-event-key` | `unicorn/prefer-keyboard-event-key` |
| `unicorn/prefer-node-append` | `unicorn/prefer-dom-node-append` |
| `unicorn/prefer-node-remove` | `unicorn/prefer-dom-node-remove` |
| `unicorn/prefer-flat-map` | `unicorn/prefer-array-flat-map` |
| `unicorn/prefer-replace-all` | `unicorn/prefer-string-replace-all` |

#### Unicorn rules removed

These rules no longer exist and should be removed from custom configs:

- `unicorn/import-index`
- `unicorn/prefer-dataset`

#### Unicorn rules now enabled

These rules were previously disabled (for IE/older Node.js support) and are now enabled:

- `unicorn/prefer-includes`
- `unicorn/prefer-array-flat-map`
- `unicorn/prefer-string-replace-all`

#### Stylistic rules removed

These formatting rules have been removed (use Prettier instead):

- `comma-dangle`
- `function-paren-newline`
- `max-len`
- `no-extra-parens`
- `spaced-comment`

---

## Common Migration Scenarios

### Scenario 1: Simple project with base config

**Before:**

```
.eslintrc.json
```

```json
{
  "extends": ["eslint-config-amex"]
}
```

**After:**

```
eslint.config.js
```

```javascript
import amexConfig from 'eslint-config-amex';

export default [...amexConfig];
```

### Scenario 2: Project with custom rules

**Before:**

```javascript
// .eslintrc.js
module.exports = {
  extends: ['eslint-config-amex'],
  rules: {
    'no-console': 'warn',
    'import/order': ['error', { 'newlines-between': 'always' }],
  },
};
```

**After:**

```javascript
// eslint.config.js
import amexConfig from 'eslint-config-amex';

export default [
  ...amexConfig,
  {
    rules: {
      'no-console': 'warn',
      // Note: import/ is now import-x/
      'import-x/order': ['error', { 'newlines-between': 'always' }],
    },
  },
];
```

### Scenario 3: Project with overrides

**Before:**

```javascript
// .eslintrc.js
module.exports = {
  extends: ['eslint-config-amex'],
  overrides: [
    {
      files: ['*.test.js'],
      env: { jest: true },
      rules: {
        'no-unused-expressions': 'off',
      },
    },
  ],
};
```

**After:**

```javascript
// eslint.config.js
import amexConfig from 'eslint-config-amex';
import globals from 'globals';

export default [
  ...amexConfig,
  {
    files: ['**/*.test.js'],
    languageOptions: {
      globals: globals.jest,
    },
    rules: {
      'no-unused-expressions': 'off',
    },
  },
];
```

### Scenario 4: Project with TypeScript

**Before:**

```javascript
// .eslintrc.js
module.exports = {
  extends: ['eslint-config-amex'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    // TypeScript rules
  },
};
```

**After:**

```javascript
// eslint.config.js
import amexConfig from 'eslint-config-amex';
import tseslint from 'typescript-eslint';

export default [
  ...amexConfig,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // TypeScript rules
    },
  },
];
```

### Scenario 5: Monorepo with multiple configs

**Before:**

```javascript
// packages/app/.eslintrc.js
module.exports = {
  root: true,
  extends: ['eslint-config-amex'],
};
```

**After:**

```javascript
// packages/app/eslint.config.js
import amexConfig from 'eslint-config-amex';

export default [
  {
    ignores: ['node_modules/**'],
  },
  ...amexConfig,
];
```

---

## Troubleshooting

### Error: "eslint.config.js" not found

Ensure your config file is named exactly `eslint.config.js` (or `eslint.config.mjs` for explicit ESM).

### Error: Cannot use import statement

Your project needs to support ESM. Either:

1. Add `"type": "module"` to your `package.json`, or
2. Rename to `eslint.config.mjs`

### Error: Plugin "X" not found

Plugin registration changed in flat config. Plugins are now objects in the config:

```javascript
import somePlugin from 'eslint-plugin-some';

export default [
  {
    plugins: {
      some: somePlugin,
    },
    rules: {
      'some/rule': 'error',
    },
  },
];
```

### Warning: "import-x/no-named-as-default-member"

This is an informational warning and can be safely ignored. It's suggesting an alternative import style that isn't required.

### Error: Rule "import/X" not found

Replace `import/` with `import-x/` in your custom rules:

```javascript
// Before
'import/no-cycle': 'error'

// After
'import-x/no-cycle': 'error'
```

### Error: Rule "unicorn/import-index" not found

This rule was removed in eslint-plugin-unicorn v56. Remove it from your custom rules.

### Files not being linted

In flat config, you may need to explicitly include file patterns:

```javascript
export default [
  ...amexConfig,
  {
    files: ['**/*.js', '**/*.jsx', '**/*.mjs', '**/*.cjs'],
  },
];
```

---

## Need Help?

- [ESLint Flat Config Migration Guide](https://eslint.org/docs/latest/use/configure/migration-guide)
- [eslint-config-amex Issues](https://github.com/americanexpress/eslint-config-amex/issues)
