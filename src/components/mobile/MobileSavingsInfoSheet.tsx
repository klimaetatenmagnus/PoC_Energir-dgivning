import React from 'react';
import { MobileSheet, MobileSheetCloseButton } from './MobileSheet';
import { DEFAULT_PRICE_PER_KWH } from '../../utils/tiltakSavings';
import {
  SOLAR_EXPORT_SHARE_SMAAHUS,
  SOLAR_PRICE_FACTOR_SMAAHUS,
} from '../../utils/solarEconomics';
import './MobileHowItWorksSheet.css';

interface MobileSavingsInfoSheetProps {
  onClose: () => void;
  onShowHowItWorks: () => void;
}

const formatPrice = (value: number) =>
  value.toLocaleString('nb-NO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatPercent = (value: number) => `${Math.round(value * 100)} %`;

/**
 * Forklarer «Kan spare opptil» i bunnlinja: hvilken strømpris som brukes
 * og hvordan kroneverdien regnes ut.
 */
export const MobileSavingsInfoSheet: React.FC<MobileSavingsInfoSheetProps> = ({
  onClose,
  onShowHowItWorks,
}) => {
  const price = formatPrice(DEFAULT_PRICE_PER_KWH);

  return (
    <MobileSheet
      label="Slik regner vi ut besparelsen"
      onClose={onClose}
      className="mobile-how-it-works"
    >
      <div className="mobile-how-it-works__header">
        <MobileSheetCloseButton onClick={onClose} />
      </div>
      <div className="mobile-how-it-works__content">
        <h2>Slik regner vi ut besparelsen</h2>
        <p>
          «Kan spare opptil» viser hvor mye du kan spare i året hvis du gjennomfører alle tiltakene
          som ikke er gjort fra før.
        </p>

        <h3>Strømpris</h3>
        <p>
          Vi gjør om spart energi til kroner med en fast strømpris på <strong>{price} kr/kWh</strong>.
          Vi har lagt Norgespris til grunn:
        </p>
        <ul className="mobile-how-it-works__sum">
          <li>
            <span>Norgespris</span>
            <span>0,50 kr</span>
          </li>
          <li>
            <span>Nettleie og avgifter</span>
            <span>ca. 0,60 kr</span>
          </li>
          <li>
            <span>Til sammen</span>
            <span>ca. {price} kr</span>
          </li>
        </ul>
        <p>
          Nettleie og avgifter er hva en gjennomsnittsbolig betaler hos Elvia, med elavgift,
          Enova-avgift og mva. Alle priser er per kWh og inkludert mva. Hva du betaler, avhenger av
          strømavtalen din og hvor mye strøm du bruker.
        </p>

        <h3>Utregningen</h3>
        <p>Spart energi (kWh) × {price} kr/kWh = spart beløp per år.</p>
        <p>
          Tiltakene påvirker hverandre. Er boligen godt isolert, trenger den mindre varme, og da
          sparer en varmepumpe mindre. Derfor er samlet besparelse lavere enn summen av tiltakene
          hver for seg.
        </p>
        <p>
          Kan du velge mellom flere typer varmepumpe, regner vi med den som gir størst besparelse.
        </p>
        <p>
          Fra solceller på småhus selges rundt {formatPercent(SOLAR_EXPORT_SHARE_SMAAHUS)} av
          strømmen til nettet, til omtrent halv pris. Solstrøm fra småhus regnes derfor til{' '}
          {formatPercent(SOLAR_PRICE_FACTOR_SMAAHUS)} av strømprisen.
        </p>

        <p className="mobile-how-it-works__note">
          Hvor mye energi du sparer, beregnes ut fra bygningstype, byggeår og bruksareal fra
          Matrikkelen. Tallene er estimater. Den faktiske besparelsen avhenger av blant annet
          boligens tilstand, hvordan du bruker energi og strømprisen.
        </p>

        <button type="button" className="mobile-how-it-works__more" onClick={onShowHowItWorks}>
          Mer om hvordan Energinøkkelen regner
        </button>
      </div>
    </MobileSheet>
  );
};
