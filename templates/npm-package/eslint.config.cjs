const javascript = require('eslint-config-nstarter');
const typescript = require('eslint-config-nstarter/typescript');
const globals = require('globals');

module.exports = [
    { ignores: ['**/dist/**', '**/coverage/**', '**/lint/**', '**/test/**', '**/typings/**'] },
    ...javascript,
    ...typescript,
    {
        languageOptions: {
            globals: globals.node,
            parserOptions: { tsconfigRootDir: __dirname }
        }
    }
];
