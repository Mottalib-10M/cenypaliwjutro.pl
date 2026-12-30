/** Composition d'un litre au prix maximal : prix de gros, accise, opłata paliwowa, 0,30 zł, TVA. */
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Frame, ResultPanel, T, zl, litr, opcje, useStan, NAZWY, nr, pct, dzien, type L, type Paliwo } from './kit';
import type { Skl } from './Po2027Calc';
import { rokMP } from '../../lib/engine/ceny';

interface Props { lang: L; sklad: Record<Paliwo, Skl>; poz: number | null; ogl: string; url: string; rok: string; litry?: number; paliwo?: Paliwo; methodHref?: string }

export default function SkladCalc({ lang, sklad, poz, ogl, url, rok, litry: l0 = 975, paliwo = 'pb95', methodHref }: Props) {
  const [v, set] = useStan({ p: paliwo as string, l: l0 });
  const p = (['pb95', 'pb98', 'on'].includes(v.p as string) ? v.p : 'pb95') as Paliwo;
  const l = v.l as number;
  const k = sklad[p];
  // Podatki na litrze zaokrąglone do grosza, jak na ekranie: roczna kwota = litry × ta sama kwota (1,90 zł × 1000 l = 1900 zł).
  const podatki = k.akcyza + k.oplata + k.vat;
  const podatkiL = Math.round(podatki * 100) / 100;
  const form = (
    <>
      <SelectField id="sk-p" label={T(lang, 'Paliwo', 'Fuel')} value={p} onChange={set('p')} options={opcje(lang, ['pb95', 'pb98', 'on'])} />
      <NumberField id="sk-l" label={T(lang, 'Ile litrów tankujesz w roku', 'Litres you buy in a year')} value={l} onChange={set('l')} unit="l" min={1} max={1000000} lang={lang} help={T(lang, `Np. ${nr(l0, lang)} l: 15 000 km rocznie przy spalaniu 6,5 litra na 100 km`, `E.g. ${nr(l0, lang)} l: 15,000 km a year at 6.5 litres per 100 km`)} />
    </>
  );
  return <Frame form={form} result={
    <ResultPanel lang={lang} head={T(lang, `${NAZWY.pl[p]}: podatki w litrze`, `${NAZWY.en[p]}: tax in a litre`)} value={litr(podatki, lang)}
      sub={T(lang, `${pct(podatki / k.brutto, lang)} ceny ${litr(k.brutto, lang)} · ${zl(podatkiL * l, lang, 0)} na ${nr(l, lang)} l`, `${pct(podatki / k.brutto, lang)} of ${litr(k.brutto, lang)} · ${zl(podatkiL * l, lang, 0)} on ${nr(l, lang)} l`)}
      bar={{ total: k.brutto, aria: T(lang, 'Skład ceny litra', 'Breakdown of a litre'), segments: [
        { label: T(lang, `Paliwo w hurcie ${pct(k.hurt / k.brutto, lang)}`, `Wholesale fuel ${pct(k.hurt / k.brutto, lang)}`), value: k.hurt, color: '#64748b' },
        { label: T(lang, `Koszty i marża stacji ${pct(k.marza / k.brutto, lang)}`, `Station costs and margin ${pct(k.marza / k.brutto, lang)}`), value: k.marza, color: '#94a3b8' },
        { label: T(lang, `Podatki i opłaty razem ${pct(podatki / k.brutto, lang)}`, `Taxes and levies together ${pct(podatki / k.brutto, lang)}`), value: podatki, color: '#B3122E' },
      ] }}
      rows={[
        { label: T(lang, 'Paliwo w hurcie (bez akcyzy i opłaty)', 'Wholesale fuel (before excise and levy)'), value: litr(k.hurt, lang) },
        { label: T(lang, 'Koszty i marża stacji (0,30 zł/l z ustawy)', 'Station costs and margin (PLN 0.30/l by law)'), value: litr(k.marza, lang) },
        { label: rok === '2026' ? T(lang, 'Akcyza (obniżona)', 'Excise (reduced)') : T(lang, 'Akcyza', 'Excise'), value: litr(k.akcyza, lang) },
        { label: T(lang, `Opłata paliwowa ${rok}`, `${rok} fuel levy`), value: litr(k.oplata, lang) },
        { label: T(lang, 'VAT 8 %', 'VAT 8%'), value: litr(k.vat, lang), strong: true },
      ]}
      hyp={T(lang, `${poz ? `Cena netto ${litr(k.netto, lang)} i cena z VAT z obwieszczenia w Monitorze Polskim ${rokMP(url)}, poz. ${poz}, z ${dzien(ogl, lang, false, true)}.` : `Cena z VAT z komunikatu Ministerstwa Energii z ${dzien(ogl, lang, false, true)}; cena netto ${litr(k.netto, lang)} = cena z VAT ÷ 1,08.`} Cena hurtowa = netto − 0,30 zł kosztów i marży stacji − akcyza − opłata paliwowa (wzór z ustawy o zapasach, w źródłach). Opłata emisyjna i zapasy obowiązkowe siedzą w cenie hurtowej.`, `${poz ? `Net price ${litr(k.netto, lang)} and VAT-inclusive price from Monitor Polski ${rokMP(url)}, item ${poz}, of ${dzien(ogl, lang, false, true)}.` : `VAT-inclusive price from the Ministry of Energy announcement of ${dzien(ogl, lang, false, true)}; net price ${litr(k.netto, lang)} = VAT-inclusive price ÷ 1.08.`} Wholesale = net − PLN 0.30 − excise − fuel levy (Article 34a(2) of the Stocks Act). The emission fee and compulsory stocks sit inside the wholesale price.`)}
      methodHref={methodHref} copyText={`${NAZWY[lang][p]}: ${litr(podatki, lang)}`} />} />;
}
