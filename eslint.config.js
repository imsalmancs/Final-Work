// ✅ Expo + React Native + Prettier + Flat Config (ESLint 9+ compatible)

// Official ESLint config tools
const { defineConfig } = require('eslint/config');

// Expo’s built-in lint rules (React Native, JSX, Hooks)
const expoConfig = require('eslint-config-expo/flat');

// Import Prettier plugin for formatting checks
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  // Base Expo config
  expoConfig,

  // Custom settings
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
    ignores: ['dist/*', 'node_modules/*'],

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },

    plugins: {
      prettier: prettierPlugin,
    },

    rules: {
      // ✅ React rules (Expo already covers most)
      'react/react-in-jsx-scope': 'off', // Not needed in Expo/React Native
      'react/prop-types': 'off',

      // ✅ Code style rules
      semi: ['error', 'always'],
      quotes: ['error', 'single'],

      // ✅ Integrate Prettier
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          semi: true,
          trailingComma: 'es5',
          tabWidth: 2,
          bracketSpacing: true,
          arrowParens: 'avoid',
        },
      ],
    },
  },

  // ✅ Prettier config (to avoid conflicts with ESLint rules)
  prettierConfig,
]);
