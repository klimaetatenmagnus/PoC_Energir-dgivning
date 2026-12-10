import { SOLAR_FILTER_DEFAULTS } from './solarFilter.ts';

const pct = (value: number) => `${Math.round(value * 100)} %`;

/**
 * Forklaring av solberegningen til brukerne. Tallene hentes fra den delte
 * formelen, så teksten alltid stemmer med det som faktisk beregnes.
 */
export const SOLAR_METHOD_TEXT =
  `Vi tar med takflater som får mer enn ${SOLAR_FILTER_DEFAULTS.minRadiation} kWh/m² sol i året ` +
  `og er minst ${SOLAR_FILTER_DEFAULTS.minArea} m². For hver takflate ganges solinnstrålingen med arealet. ` +
  `Deretter antas det at ${pct(SOLAR_FILTER_DEFAULTS.areaCoverage)} av takarealet kan dekkes med solceller, ` +
  `og at solcellene har en virkningsgrad på ${pct(SOLAR_FILTER_DEFAULTS.panelEfficiency)}.`;
