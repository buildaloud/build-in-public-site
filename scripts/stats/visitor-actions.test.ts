import { describe, expect, it } from 'vitest';
import { shapeVisitorActions } from './visitor-actions';

describe('shapeVisitorActions', () => {
  it('adds up guesses by answer and signups by outcome across places, and who visitors are', () => {
    const shaped = shapeVisitorActions([
      { name: 'guess_dollar_never', count: 4 },
      { name: 'guess_dollar_june', count: 2 },
      { name: 'signup_submit_guess', count: 2 },
      { name: 'signup_submit_side', count: 1 },
      { name: 'signup_ok_guess', count: 2 },
      { name: 'signup_backup_side', count: 1 },
      { name: 'who_builder', count: 5 },
      { name: 'who_bot', count: 1 },
      { name: 'page_view', count: 99 },
    ]);
    expect(shaped).toEqual({
      guesses: { dollar_never: 4, dollar_june: 2 },
      who: { builder: 5, bot: 1 },
      signups: { submit: 3, ok: 2, backup: 1 },
    });
  });

  it('is all zeros with no events', () => {
    expect(shapeVisitorActions([])).toEqual({ guesses: {}, who: {}, signups: { submit: 0, ok: 0, backup: 0 } });
  });
});
