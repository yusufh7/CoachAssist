import { assertEquals } from 'jsr:@std/assert';
import { inactiveForTwelveMonths } from './retention.ts';

const now = new Date('2026-12-22T12:00:00Z');

Deno.test('deletes an account whose last sign-in was over 12 months ago', () => {
  assertEquals(inactiveForTwelveMonths({ created_at: '2024-01-01T00:00:00Z', last_sign_in_at: '2025-12-21T23:59:59Z' }, now), true);
});

Deno.test('keeps an account at exactly 12 months since its last sign-in', () => {
  assertEquals(inactiveForTwelveMonths({ created_at: '2024-01-01T00:00:00Z', last_sign_in_at: '2025-12-22T12:00:00Z' }, now), false);
});

Deno.test('keeps an account with a recent sign-in', () => {
  assertEquals(inactiveForTwelveMonths({ created_at: '2024-01-01T00:00:00Z', last_sign_in_at: '2026-12-01T00:00:00Z' }, now), false);
});

Deno.test('uses creation date when an account has never signed in', () => {
  assertEquals(inactiveForTwelveMonths({ created_at: '2025-01-01T00:00:00Z', last_sign_in_at: null }, now), true);
});

Deno.test('does not delete an account with an invalid activity date', () => {
  assertEquals(inactiveForTwelveMonths({ created_at: 'not-a-date' }, now), false);
});
