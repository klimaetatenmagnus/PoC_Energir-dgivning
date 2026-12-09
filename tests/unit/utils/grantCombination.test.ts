import { describe, it, expect } from 'vitest';
import { showsEnovaWithOtherPublicGrant } from '../../../src/components/FigmaBlokk/components/Tiltak/grantCombination.ts';

describe('showsEnovaWithOtherPublicGrant', () => {
  it('er sann når Enova og Oslo kommune vises sammen', () => {
    expect(
      showsEnovaWithOtherPublicGrant([{ overskrift: 'Enova' }, { overskrift: 'Oslo kommune' }])
    ).toBe(true);
  });

  it('kjenner igjen «Enova SF» og Byantikvaren', () => {
    expect(
      showsEnovaWithOtherPublicGrant([{ overskrift: 'Enova SF' }, { overskrift: 'Byantikvaren' }])
    ).toBe(true);
  });

  it('er usann med bare Enova-ordninger', () => {
    expect(
      showsEnovaWithOtherPublicGrant([{ overskrift: 'Enova' }, { overskrift: 'Enova' }])
    ).toBe(false);
  });

  it('er usann uten Enova', () => {
    expect(showsEnovaWithOtherPublicGrant([{ overskrift: 'Oslo kommune' }])).toBe(false);
  });

  it('ser bort fra ordninger uten tilbyder', () => {
    expect(
      showsEnovaWithOtherPublicGrant([{ overskrift: 'Enova' }, { overskrift: null }, {}])
    ).toBe(false);
  });

  it('er usann for tom liste', () => {
    expect(showsEnovaWithOtherPublicGrant([])).toBe(false);
  });
});
