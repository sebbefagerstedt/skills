import { expect, test } from 'vitest';
import { orderTotal } from './total';
test('sums lines', () => expect(orderTotal([{ price: 2, qty: 3 }])).toBe(6));
