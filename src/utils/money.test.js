import { it, expect, describe } from 'vitest';
import { formatMoney } from './money';

describe('FormatMoney Function', () => {
    it('Format 1999 Cents as $19.99', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });

    it('If displays two decimals', () => {
        expect(formatMoney(1090)).toBe('$10.90');
        expect(formatMoney(100)).toBe('$1.00')
    });

    it('If it works with number 0', () => {
        expect(formatMoney(0)).toBe('$0.00');
    });

    it('if it works with -999 and -100', () => {
        expect(formatMoney(-999)).toBe('-$9.99');
        expect(formatMoney(-100)).toBe('-$1.00');
    })
})

