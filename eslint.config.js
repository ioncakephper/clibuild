// eslint.config.js
import globals from 'globals';
import pluginJs from '@eslint/js';
import pluginPrettier from 'eslint-plugin-prettier';
import configPrettier from 'eslint-config-prettier';
import pluginJsonc from 'eslint-plugin-jsonc';
import parserJsonc from 'jsonc-eslint-parser';

export default [
  {
    // Ignores from .eslintignore and common ignores
    ignores: ['build/', 'dist/', 'node_modules/', '.qodo/', '.gemini/tmp/', 'package-lock.json'],
  },
  pluginJs.configs.recommended, // eslint:recommended
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  // Prettier config
  configPrettier, // eslint-config-prettier
  {
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      'prettier/prettier': 'error',
    },
  },
  // JSONC config (for .json and .jsonc files)
  {
    files: ['*.json', '*.jsonc'],
    languageOptions: {
      parser: parserJsonc,
    },
    ...pluginJsonc.configs['flat/recommended'], // equivalent to "plugin:jsonc/recommended"
    rules: {
      // You can add specific JSON rules here if needed
    },
  },
  // If you want to explicitly define rules for .js, .jsx, .mjs etc.
  {
    files: ['**/*.js', '**/*.jsx', '**/*.mjs'],
    rules: {
      // Add specific JS rules here if needed, e.g. "indent": ["error", 2]
    },
  },
  // Jest config for test files
  {
    files: ['**/*.test.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
];
