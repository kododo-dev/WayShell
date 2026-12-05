import { describe, expect, it } from 'vitest';
import { initials } from '../src/app/SideMenu.js';

describe('initials', () => {
  it.each([
    ['Ada Lovelace', 'AL'],
    ['jan.kowalski@example.com', 'JK'],
    ['@foo', 'F'],
    ['łukasz', 'Ł'],
  ])('of %s is %s', (name, expected) => {
    expect(initials(name)).toBe(expected);
  });

  it('is none without letters, so the avatar shows its icon', () => {
    expect(initials('')).toBeUndefined();
    expect(initials('@')).toBeUndefined();
  });
});
