/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'core',
        'design',
        'icons',
        'ui',
        'platform',
        'state',
        'data',
        'screens',
        'navigation',
        'wizard',
        'ci',
        'build',
        'docs',
        'deps',
      ],
    ],
  },
};
