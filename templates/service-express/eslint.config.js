import javascript from 'eslint-config-nstarter';
import typescript from 'eslint-config-nstarter/typescript';
import globals from 'globals';

export default [
    {
        ignores: [
            '**/dist/**',
            '**/coverage/**',
            '**/lint/**',
            '**/test/**',
            '**/typings/**'
        ]
    },
    ...javascript,
    ...typescript,
    {
        languageOptions: {
            globals: {
                ...globals.node,
                Constructor: 'readonly',
                Callback: 'readonly'
            },
            parserOptions: {
                tsconfigRootDir: import.meta.dirname
            }
        }
    },
    {
        files: ['server/src/entities/**/*.ts'],
        rules: {
            '@typescript-eslint/explicit-member-accessibility': [
                'error',
                {
                    overrides: {
                        properties: 'off'
                    }
                }
            ]
        }
    }
];
