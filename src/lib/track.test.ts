import { afterEach, describe, expect, it, vi } from 'vitest';
import { track } from './track';

afterEach(() => vi.unstubAllGlobals());

describe('track', () => {
  it('sends a named event to Google Analytics', () => {
    const gtag = vi.fn();
    vi.stubGlobal('gtag', gtag);
    track('guess_dollar_never');
    expect(gtag).toHaveBeenCalledWith('event', 'guess_dollar_never');
  });

  it('does nothing when analytics is blocked', () => {
    expect(() => track('guess_dollar_never')).not.toThrow();
  });
});
