const expoConfig = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

/**
 * The dependency rule of the architecture is enforced here rather than in a
 * README, because a rule nobody can break is worth more than a rule everybody
 * agrees with. See docs/architecture.md.
 *
 *   navigation ──▶ screens ──▶ state / data / ui ──▶ core / design / icons / platform
 *
 * Arrows only ever point right. `core` is pure TypeScript: no React Native,
 * no navigation, no app state, no knowledge that a screen exists.
 */
const OUTWARD = (from, to) => ({
  group: [`@/${to}/*`, `@/${to}`],
  message: `\`${from}\` must not depend on \`${to}\`: dependencies point inward only.`,
});

const layer = (name, forbidden) => ({
  files: [`src/${name}/**/*.{ts,tsx}`],
  ignores: [`src/${name}/**/*.test.{ts,tsx}`],
  rules: {
    'no-restricted-imports': ['error', { patterns: forbidden.map((to) => OUTWARD(name, to)) }],
  },
});

module.exports = [
  {
    ignores: ['dist/*', 'ios/*', 'android/*', '.expo/*', 'coverage/*'],
  },
  ...expoConfig,
  {
    rules: {
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
      'no-param-reassign': 'error',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },

  // ── Architectural boundaries ───────────────────────────────────────────────
  layer('core', ['design', 'icons', 'ui', 'platform', 'state', 'data', 'screens', 'navigation']),
  layer('design', ['ui', 'platform', 'state', 'data', 'screens', 'navigation']),
  layer('icons', ['ui', 'platform', 'state', 'data', 'screens', 'navigation']),
  layer('ui', ['platform', 'state', 'data', 'screens', 'navigation']),
  layer('platform', ['state', 'data', 'screens', 'navigation']),
  layer('data', ['state', 'ui', 'screens', 'navigation']),
  layer('state', ['screens', 'navigation']),

  prettier,
];
