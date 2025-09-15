import { describe, expect, test } from 'vitest';

import { cn } from '../utils';

describe('cn with conditional classes', () => {
    test('connect classnames', () => {
        expect(cn('text-red-500', 'bg-blue-500', 'text-lg'))
            .toBe('text-red-500 bg-blue-500 text-lg');
        expect(cn('text-red-500', 'bg-blue-500', 'text-lg', 'hover:bg-green-500'))
            .toBe('text-red-500 bg-blue-500 text-lg hover:bg-green-500');
        expect(cn('text-red-500', 'bg-blue-500', 'text-lg', 'hover:bg-green-500', 'text-red-500'))
            .toBe('bg-blue-500 text-lg hover:bg-green-500 text-red-500');
    });

    test('handle multiple classnames', () => {
        expect(cn('text-red-500', 'bg-blue-500', 'text-lg', 'hover:bg-green-500', 'text-red-500', 'text-blue-500'))
            .toBe('bg-blue-500 text-lg hover:bg-green-500 text-blue-500');
        expect(cn('p-2', 'p-1')).toBe('p-1');
        expect(cn('text-xl', 'text-sm')).toBe('text-sm');
    },
    );
});
