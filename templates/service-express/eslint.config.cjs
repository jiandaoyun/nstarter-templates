const javascript = require('eslint-config-nstarter');
const typescript = require('eslint-config-nstarter/typescript');
const globals = require('globals');

module.exports = [
    { ignores: ['**/dist/**', '**/coverage/**', '**/lint/**', '**/test/**', '**/typings/**'] },
    ...javascript,
    ...typescript,
    {
        languageOptions: {
            globals: { ...globals.node, Constructor: 'readonly', Callback: 'readonly' },
            parserOptions: { tsconfigRootDir: __dirname }
        }
    },
    {
        files: ['server/src/entities/**/*.ts'],
        rules: {
            '@typescript-eslint/explicit-member-accessibility': ['error', { overrides: { properties: 'off' } }]
        }
    }
];
