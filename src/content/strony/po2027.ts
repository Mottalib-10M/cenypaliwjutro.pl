import { defineStrona } from '../../lib/strona-typy';
import { O, po2027, styczen, sk, EX, rok } from '../wspolne';
import { P } from '../../lib/params';

const PAL = ['pb95', 'pb98', 'on'] as const;

export default defineStrona({
  id: 'po2027', group: 'podatki', order: 1, tool: 'po2027',
  related: ['cpn', 'akcyza', 'prognoza', 'benzyna95'],
  sources: ['vat1803', 'mfCpn', 'akcyza1289', 'akcyzaUstawa', 'oplata2027', 'ustawa415'],
  pl: {
    slug: 'ceny-paliw-2027', nav: 'Ceny paliw 2027', card: 'Ile kosztuje litr w styczniu 2027 r. z pełną akcyzą i od lutego, jeśli wróci VAT 23 %.',
    title: 'Ceny paliw 2027: litr po końcu CPN, VAT 23 % i akcyza',
    description: 'Ceny paliw 2027: ile może kosztować benzyna 95, 98 i olej napędowy w styczniu z pełną akcyzą i od 1 lutego, jeśli wróci VAT 23 %, przy dzisiejszym hurcie.',
    h1: 'Ceny paliw 2027 po końcu pakietu „Ceny Paliw Niżej” (CPN)',
    intro: (h) => `Ceny paliw 2027 przy dzisiejszym hurcie: benzyna 95 w styczniu około ${h.l(styczen('pb95'))}, od 1 lutego około ${h.l(po2027('pb95'))}, jeśli wróci VAT 23 %.`,
    resume: (h) => `Pakiet „Ceny Paliw Niżej” (CPN) został przedłużony tylko częściowo. VAT 8 % i cena maksymalna obowiązują do ${h.dateK(h.D.BIEZACY_OKRES.do)} Od 1 stycznia 2027 r. wraca jednak akcyza ustawowa (${h.zl(P.akcyza.pb_ustawowa)} za 1000 litrów benzyny i ${h.zl(P.akcyza.on_ustawowa)} oleju napędowego) i rośnie opłata paliwowa. Przy cenie hurtowej z ostatniego obwieszczenia benzyna 95 kosztowałaby w styczniu około ${h.l(styczen('pb95'))}, a olej napędowy około ${h.l(styczen('on'))}; ostatnie ceny maksymalne to ${h.l(sk('pb95').brutto)} i ${h.l(sk('on').brutto)}. Jeśli VAT 8 % nie zostanie przedłużony, od 1 lutego 2027 r. wróci stawka 23 %: benzyna 95 kosztowałaby około ${h.l(po2027('pb95'))}, a olej napędowy około ${h.l(po2027('on'))}. Na pełnym baku 50 litrów benzyny to ${h.zl((po2027('pb95') - sk('pb95').brutto) * 50, 2)} więcej niż dziś. To scenariusz, nie prognoza: zakłada niezmienioną cenę hurtową i 0,30 zł/l kosztów i marży stacji; obie kwoty zmienisz w kalkulatorze. Liczby przeliczamy przy każdym nowym obwieszczeniu.`,
    faqs: (h) => [
      { q: 'Czy pakiet CPN zostanie przedłużony?', a: `Tak, w części. Rozporządzenie z 29 grudnia 2026 r. (Dziennik Ustaw 2026, poz. 1803) przedłużyło VAT 8 % do ${h.dateK(h.D.BIEZACY_OKRES.do)} Obniżona akcyza nie została przedłużona. Co będzie od lutego, jeszcze nie wiadomo. Wcześniej pakiet był przedłużany i przerywany: ceny maksymalne obowiązywały w ${h.num(h.D.OKRESY.length)} okresach.` },
      { q: 'Dlaczego koszty i marża stacji po 2027 r. mogą być inne niż 0,30 zł?', a: 'Kwota 0,30 zł na litrze to koszty i marża stacji przyjęte w ustawie do liczenia ceny maksymalnej. Bez limitu stacje ustalają marże same, a te zależą od konkurencji i lokalizacji. Dlatego kalkulator pozwala wpisać inną marżę i od razu pokazuje cenę. Każde 10 groszy marży to około 12 groszy w cenie z VAT 23 %.' },
      { q: 'O ile wzrośnie opłata paliwowa w 2027 r.?', a: `Dla benzyny z ${h.zl(P.oplata_paliwowa.pb_2026, 2)} do ${h.zl(P.oplata_paliwowa.pb_2027, 2)} za 1000 litrów, dla oleju napędowego z ${h.zl(P.oplata_paliwowa.on_2026, 2)} do ${h.zl(P.oplata_paliwowa.on_2027, 2)}. Na litrze to niecały grosz i ponad grosz, wielokrotnie mniej niż efekt VAT i akcyzy. Opłata trafia do ceny niezależnie od pakietu „Ceny Paliw Niżej”.` },
      { q: 'Ile więcej zapłacę w roku?', a: `Przy ${h.num(EX.km_rok)} km rocznie i spalaniu ${h.num(EX.spalanie_pb, 1)} l/100 km benzyny 95 wzrost ceny do ${h.l(po2027('pb95'))} oznacza ${h.zl(rok('pb95').litry * (po2027('pb95') - sk('pb95').brutto))} więcej na rok. Wpisz w kalkulator swoje litry miesięcznie, aby zobaczyć własną kwotę. Tę cenę liczymy z VAT 23 %, czyli od lutego, jeśli obniżka nie zostanie przedłużona.` },
    ],
    body: (h) => `<h2>Ceny paliw 2027: scenariusz dla trzech paliw</h2>
<p>Tabela pokazuje dzisiejszą cenę maksymalną i ceny w 2027 r. przy tej samej cenie hurtowej: w styczniu z VAT 8 %, pełną akcyzą i nową opłatą paliwową, a od lutego z VAT 23 %, jeśli obniżka nie zostanie przedłużona. Podstawą są ${h.src('vat1803', 'rozporządzenie o VAT')} i ${h.src('mfCpn', 'komunikat Ministerstwa Finansów')}.</p>
${h.table(['Paliwo', 'Dziś', 'Styczeń 2027', 'Od 1 lutego, VAT 23 %'], PAL.map((p) => [h.fn(p), h.l(sk(p).brutto), h.l(styczen(p)), h.l(po2027(p))]), `Cena hurtowa z ogłoszenia z ${h.date(h.D.OSTATNIA.ogl)}`, ['l', 'r', 'r', 'r'])}
<h2>Skąd bierze się wzrost</h2>
<p>W styczniu decyduje akcyza: rośnie o ${h.gr((P.akcyza.pb_ustawowa - P.akcyza.pb_obnizona) / 1000)} na litrze benzyny i o ${h.gr((P.akcyza.on_ustawowa - P.akcyza.on_obnizona) / 1000)} na litrze oleju napędowego, a VAT nalicza się także od niej. Od lutego większą część dałby VAT: 23 % zamiast 8 % od całej ceny netto. Cena hurtowa benzyny 95 bez akcyzy i opłaty wynosi dziś ${h.l(sk('pb95').hurt)}; jeśli spadnie, wzrost będzie mniejszy, jeśli wzrośnie, większy. Kalkulator pozwala wpisać inną cenę hurtową.</p>
<h2>Kiedy warto zatankować</h2>
<p>Zatankowanie do pełna przed 1 stycznia pozwala uniknąć wyższej akcyzy, a przed 1 lutego także VAT 23 %, jeśli obniżka nie zostanie przedłużona. Dla firm z flotą rachunek wygląda inaczej, bo odliczają VAT: dla nich liczy się głównie wzrost akcyzy i opłaty paliwowej. Bieżące ceny śledzi strona ${h.a('cena-maksymalna', 'cena maksymalna paliw')}.</p>`,
  },
  en: {
    slug: 'fuel-prices-2027', nav: 'Fuel prices 2027', card: 'What a litre costs in January 2027 with full excise, and from February if 23% VAT returns.',
    title: 'Fuel prices 2027 in Poland: after CPN, 23% VAT and excise',
    description: 'Fuel prices 2027 in Poland: what petrol 95, 98 and diesel may cost in January with full excise, and from 1 February if 23% VAT returns, at today’s wholesale.',
    h1: 'Fuel prices 2027 in Poland after the CPN package',
    intro: (h) => `Fuel prices 2027 in Poland at today’s wholesale: petrol 95 about ${h.l(styczen('pb95'))} in January and about ${h.l(po2027('pb95'))} from 1 February if 23% VAT returns.`,
    resume: (h) => `The “Ceny Paliw Niżej” (CPN, Lower Fuel Prices) package has been extended only in part. The 8% VAT rate and the maximum price run until ${h.dateK(h.D.BIEZACY_OKRES.do)} But from 1 January 2027 statutory excise returns (${h.zl(P.akcyza.pb_ustawowa)} per 1,000 litres of petrol and ${h.zl(P.akcyza.on_ustawowa)} of diesel) and the fuel levy rises. At the wholesale price in the latest notice, petrol 95 would cost about ${h.l(styczen('pb95'))} in January and diesel about ${h.l(styczen('on'))}; the latest maximum prices are ${h.l(sk('pb95').brutto)} and ${h.l(sk('on').brutto)}. If the 8% rate is not extended, 23% VAT returns on 1 February 2027: petrol 95 would cost about ${h.l(po2027('pb95'))} and diesel about ${h.l(po2027('on'))}. On a full 50-litre tank of petrol that is ${h.zl((po2027('pb95') - sk('pb95').brutto) * 50, 2)} more than today. This is a scenario, not a forecast: it assumes an unchanged wholesale price and the PLN 0.30 margin, which you can change in the calculator.`,
    faqs: (h) => [
      { q: 'Will the CPN package be extended?', a: `Yes, in part. A regulation of 29 December 2026 (Journal of Laws 2026 item 1803) extended the 8% VAT rate until ${h.dateK(h.D.BIEZACY_OKRES.do)} The excise cut was not extended. What happens from February is not known yet. The package has been extended and interrupted before: maximum prices applied in ${h.num(h.D.OKRESY.length)} periods.` },
      { q: 'Why might station costs and margin after 2027 differ from PLN 0.30?', a: 'PLN 0.30 a litre is the station costs and margin the law uses to compute the maximum price. Without a cap stations set their own margins, which depend on competition and location. That is why the calculator lets you enter a different margin and shows the price at once.' },
      { q: 'How much will the fuel levy rise in 2027?', a: `For petrol from ${h.zl(P.oplata_paliwowa.pb_2026, 2)} to ${h.zl(P.oplata_paliwowa.pb_2027, 2)} per 1,000 litres, for diesel from ${h.zl(P.oplata_paliwowa.on_2026, 2)} to ${h.zl(P.oplata_paliwowa.on_2027, 2)}. Per litre that is under one grosz and just over one grosz, many times less than the effect of VAT and excise.` },
      { q: 'How much more will I pay in a year?', a: `At ${h.num(EX.km_rok)} km a year and ${h.num(EX.spalanie_pb, 1)} l/100 km of petrol 95, a rise to ${h.l(po2027('pb95'))} means ${h.zl(rok('pb95').litry * (po2027('pb95') - sk('pb95').brutto))} more a year. Enter your own litres a month in the calculator to see your figure. This price includes 23% VAT, so it applies from February if the cut is not extended.` },
    ],
    body: (h) => `<h2>Fuel prices 2027: scenario for three fuels</h2>
<p>The table shows today’s maximum price and the 2027 prices at the same wholesale level: in January with 8% VAT, full excise and the new fuel levy, and from February with 23% VAT if the cut is not extended. The basis is the ${h.src('vat1803', 'VAT regulation')} and the ${h.src('mfCpn', 'Ministry of Finance notice')}.</p>
${h.table(['Fuel', 'Today', 'January 2027', 'From 1 February, 23% VAT'], PAL.map((p) => [h.fn(p), h.l(sk(p).brutto), h.l(styczen(p)), h.l(po2027(p))]), `Wholesale price from the notice of ${h.date(h.D.OSTATNIA.ogl)}`, ['l', 'r', 'r', 'r'])}
<h2>Where the rise comes from</h2>
<p>In January excise drives it: up ${h.gr((P.akcyza.pb_ustawowa - P.akcyza.pb_obnizona) / 1000)} a litre of petrol and ${h.gr((P.akcyza.on_ustawowa - P.akcyza.on_obnizona) / 1000)} a litre of diesel (1 grosz, gr, is PLN 0.01), and VAT is charged on it too. From February VAT would do most of it: 23% instead of 8% on the whole net price. The wholesale petrol 95 price before excise and levy is ${h.l(sk('pb95').hurt)} today; if it falls, the rise will be smaller, if it climbs, larger. The calculator lets you enter another wholesale price.</p>
<h2>When to fill up</h2>
<p>Filling up before 1 January avoids the higher excise, and before 1 February also 23% VAT if the cut is not extended. For businesses with a fleet the sum differs, since they deduct VAT: for them mainly the rise in excise and fuel levy counts. Current prices are on the ${h.a('cena-maksymalna', 'maximum fuel price')} page.</p>`,
  },
});
