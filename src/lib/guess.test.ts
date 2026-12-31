import { describe, expect, it } from 'vitest';
import { guessLine } from './guess';

describe('guessLine', () => {
  it('stays flat before a guess', () => {
    expect(guessLine(null, 5)).toBe('M0 60H500');
  });

  it('jumps at the middle of the tapped answer', () => {
    expect(guessLine(1, 5)).toBe('M0 60H150V8H500');
  });
});
