import { config as base } from '@eds-open/eslint-config-bundle/libs/index.js';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

/**
 * @type {import('eslint').Linter.Config[]}
 */
const config = [
    ...base,
    {
        ignores: ['**/*.d.ts', '**/components/ui/**/*', '**/dist/**/*', 'eslint.config.mjs', 'vite.config.mjs'],
    },
    {
        rules: {
            'max-lines-per-function': ['error', { max: 150, skipBlankLines: true, skipComments: true }],
            '@typescript-eslint/no-use-before-define': 'off',
        },
    },
    {
        // cosmos files run independently
        files: ['**/*.fixture.tsx', '**/__mocks__/*'],
        rules: {
            'import/no-unused-modules': ['off'],
            'import/no-default-export': ['off'],
        },
    },
    {
        settings: {
            tailwindcss: {
                config: dirname(fileURLToPath(import.meta.url)) + '/src/assets/css/global.css',
            },
        },
    },
];

export default config;
