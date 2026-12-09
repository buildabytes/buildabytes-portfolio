import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

/** Reuse the plugin instance a shared config already registered. */
function pluginFrom(configs, name) {
  return configs.find((entry) => entry.plugins?.[name]).plugins[name];
}

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',
      '.lighthouseci/**',
      'playwright-report/**',
      'test-results/**',
      'next-env.d.ts',
    ],
  },
  ...nextVitals,
  ...nextTypescript,
  prettier,
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    plugins: {
      react: pluginFrom(nextVitals, 'react'),
      '@typescript-eslint': pluginFrom(nextTypescript, '@typescript-eslint'),
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      'react/jsx-no-target-blank': 'error',
      'react/self-closing-comp': 'error',
    },
  },
  {
    // Tool config files conventionally export an object literal.
    files: ['*.config.{js,mjs,cjs,ts}', 'lighthouserc.cjs'],
    rules: {
      'import/no-anonymous-default-export': 'off',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];

export default config;
