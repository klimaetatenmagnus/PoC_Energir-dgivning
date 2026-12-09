/**
 * Enovas vilkår (pkt. 7e, sist endret 17.06.2026): boligen kan ikke få
 * Enova-tilskudd til et tiltak som allerede har fått annen offentlig støtte.
 * Når et tiltak viser både Enova og en annen offentlig ordning (Oslo kommune,
 * Byantikvaren), vises en merknad om dette.
 */
export const GRANT_COMBINATION_NOTE =
  'Merk: Enova gir ikke støtte hvis tiltaket allerede har fått annen offentlig støtte, for eksempel fra Oslo kommune. Sjekk vilkårene før du søker.';

const isEnova = (overskrift?: string | null): boolean =>
  typeof overskrift === 'string' && /^enova\b/i.test(overskrift.trim());

/**
 * True når listen inneholder minst én Enova-ordning og minst én ordning fra
 * en annen tilbyder. Alle andre tilbydere i appen er offentlige.
 */
export const showsEnovaWithOtherPublicGrant = (
  ordninger: ReadonlyArray<{ overskrift?: string | null }>
): boolean => {
  let enova = false;
  let other = false;
  for (const { overskrift } of ordninger) {
    if (isEnova(overskrift)) {
      enova = true;
    } else if (overskrift) {
      other = true;
    }
  }
  return enova && other;
};
