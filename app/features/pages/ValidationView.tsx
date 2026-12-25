import Link from "next/link";
import { htmlLang, pathFor, SITE_URL, urlFor, type Language } from "../../lib/data/content";
import { anchors } from "../../shared/components/Header";
import JsonLd from "../../shared/components/JsonLd";
import Article from "./Article";

// Figures: ml-predictions #130 (378 forecasts, NorKyst backtest) and the nightly run of 24.12.2026. Sites are anonymised on purpose.
const RATIOS = [
  { group: { no: "Alle 378 varsler", en: "All 378 forecasts" }, ratio: "1,012", ratioEn: "1.012" },
  { group: { no: "Varsler systemet viser", en: "Forecasts the system shows" }, ratio: "0,980", ratioEn: "0.980" },
  { group: { no: "Varsler systemet holder tilbake", en: "Forecasts the system holds back" }, ratio: "1,031", ratioEn: "1.031" },
];

const NORKYST = [
  { horizon: { no: "24 timer frem", en: "24 hours ahead" }, gain: { no: "8 prosent lavere feil", en: "8 percent lower error" } },
  { horizon: { no: "48 timer frem", en: "48 hours ahead" }, gain: { no: "21 prosent lavere feil", en: "21 percent lower error" } },
];

export const validationCopy = {
  no: {
    title: "Slik testet vi prognosene",
    description:
      "Hvordan DuxPace testet 48-timersvarselet for temperatur, oksygen og saltholdighet ved fem lokaliteter i Nordfjord, hva vi sammenlignet med, og hva som ikke virket.",
    lead: "Hvordan vi testet 48-timersvarselet, hva vi sammenlignet med, og hva som ikke virket. Sist oppdatert 25. desember 2026.",
    sections: {
      data: {
        h: "Dataene",
        p: [
          "Fem oppdrettslokaliteter i Nordfjord med sensorer i merden på 3, 5 og 10 meters dyp, som måler hvert tiende minutt. Til sammen gir det 43 tidsserier for temperatur, oksygen og saltholdighet.",
          "Fire av lokalitetene sluttet å rapportere mellom desember 2025 og mars 2026. Et varsel derfra ville handlet om fortiden, så vi viser i dag varsel bare for den lokaliteten som har ferske data.",
        ],
      },
      method: {
        h: "Metoden",
        p: [
          "Varselet lages på timesdata og starter fra siste faktiske måling. Horisonten er 48 timer.",
          "Vi sammenligner med det enkleste alternativet en oppdretter har gratis: å anta at vannet de neste 48 timene er som siste måling. Vi deler varselets gjennomsnittlige feil på feilen til dette alternativet. Under 1 betyr at varselet er bedre, over 1 at det er dårligere.",
          "Vi startet varsler på ti ukentlige tidspunkter for hver tidsserie, til sammen 378 varsler. Det gir et mer ærlig bilde enn å teste på ett enkelt tidsvindu.",
        ],
      },
      results: {
        h: "Resultatene",
        ratioCaption: "Feil i forhold til referansen, 48 timer frem, temperatur, oksygen og saltholdighet samlet (under 1 er bedre)",
        ratioCols: ["Utvalg", "Forholdstall"],
        ratioNote:
          "Samlet er varselet omtrent like godt som referansen, ikke bedre. En kontroll i systemet bestemmer hvilke varsler som vises, og varslene som slipper gjennom, er litt bedre enn referansen. Oksygenvarselet slår ikke referansen 48 timer frem, noe som også er vanlig i fagfeltet.",
        norkystCaption:
          "Tilbaketest, temperatur ved én lokalitet, 3 og 10 meters dyp: lavere feil med dempet NorKyst800, sammenlignet med det samme varselet uten NorKyst. 82 dager fra 30. mars til 21. juni 2026, med NorKyst-arkivet i stedet for selve havvarselet",
        norkystCols: ["Horisont", "Resultat"],
        norkystNote:
          "Dette er det beste resultatet så langt. Det er én lokalitet og én variabel, og en tilbaketest, ikke varsler gitt på forhånd. Fordi arkivet er mer presist enn et ekte havvarsel, er gevinsten i drift trolig mindre.",
      },
      bands: {
        h: "Usikkerhetsbåndet",
        p: [
          "Hvert varsel har et bånd som skal fange 80 prosent av målingene. Foreløpig er båndene for brede: i siste kjøring havnet alle kontrollerte serier helt innenfor båndet. Et bånd som alltid treffer, sier for lite om hvor sikkert varselet er. Det jobber vi med.",
        ],
      },
      horizon: {
        h: "Hvorfor ikke 30 dager",
        p: [
          "I ett testvindu tapte varselet mot en flat linje i 21 av 34 tidsserier 30 dager frem. Derfor viser vi bare 48 timer.",
        ],
      },
      algae: {
        h: "Alger og satellitt: et ærlig nei",
        p: [
          "Vi ville vite om fargeindekser fra Sentinel-2, først og fremst klorofyllindeksen NDCI, følger algetellingene ved en av lokalitetene. Vi koblet satellittdataene mot 16 ukentlige algeprøver.",
          "Med skyfilteret vi vanligvis bruker kunne bare én scene i hele perioden kobles til en prøve. Med et løsere filter hadde 42 av 215 scener en telling, og vi fikk 17 til 18 par per indeks. Ingenting var signifikant: NDCI mot logaritmen av antall kiselalger ga r = 0,00, og enkeltbåndene lå mellom -0,16 og +0,36.",
          "To grunner: for få prøver, og skyfilteret fjerner de fleste dagene med prøvetaking. Det betyr ikke at det er umulig, men at vi ikke kan love algevarsel fra satellitt i dag.",
        ],
      },
      notClaimed: {
        h: "Det vi ikke påstår",
        items: [
          "At varselet jevnt over slår referansen. Over alle 378 varsler gjør det ikke det.",
          "At oksygenvarselet slår referansen 48 timer frem.",
          "At usikkerhetsbåndet treffer 80 prosent i drift. Det er for bredt i dag.",
          "Et varsel 30 dager frem.",
          "Varsel for lokaliteter uten ferske data.",
          "At satellittdata forutsier alger ved disse lokalitetene i dag.",
        ],
      },
      earlier: {
        h: "Tall vi har trukket tilbake",
        p: [
          "Tidligere oppga vi tall fra ett enkelt testvindu, blant annet 80,9 prosent treff i usikkerhetsbåndet og at 21 av 43 tidsserier slo referansen. Da vi testet over mange varsler, holdt ikke tallene, så vi har fjernet dem.",
        ],
      },
    },
    source: "Kilde: DuxPace, egne tester, november og desember 2026.",
    cta: "Be om et varsel for din lokalitet",
  },
  en: {
    title: "How we tested the forecasts",
    description:
      "How DuxPace tested its 48 hour forecast of temperature, oxygen and salinity at five sites in Nordfjord, what it was compared with, and what did not work.",
    lead: "How we tested the 48 hour forecast, what we compared it with, and what did not work. Last updated 25 December 2026.",
    sections: {
      data: {
        h: "The data",
        p: [
          "Five salmon farming sites in Nordfjord with in-pen sensors at 3, 5 and 10 metres, measuring every ten minutes. Together that gives 43 time series of temperature, oxygen and salinity.",
          "Four of the sites stopped reporting between December 2025 and March 2026. A forecast from them would be about the past, so today we show forecasts only for the site with current data.",
        ],
      },
      method: {
        h: "The method",
        p: [
          "The forecast runs on hourly data and starts from the last actual reading. The horizon is 48 hours.",
          "We compare it with the simplest option a farmer has for free: assume the water over the next 48 hours stays at the last reading. We divide the forecast's mean error by the error of that option. Below 1 means the forecast is better, above 1 that it is worse.",
          "We started forecasts at ten weekly points for each time series, 378 forecasts in total. That gives a more honest picture than testing on a single time window.",
        ],
      },
      results: {
        h: "The results",
        ratioCaption: "Error relative to the baseline, 48 hours ahead, temperature, oxygen and salinity pooled (below 1 is better)",
        ratioCols: ["Group", "Ratio"],
        ratioNote:
          "Overall the forecast is about as good as the baseline, not better. A check in the system decides which forecasts are shown, and the forecasts that pass it are slightly better than the baseline. The oxygen forecast does not beat the baseline 48 hours ahead, which is also common in the field.",
        norkystCaption:
          "Backtest, temperature at one site, 3 and 10 metres: lower error with damped NorKyst800, compared with the same forecast without NorKyst. 82 days from 30 March to 21 June 2026, using the NorKyst archive in place of its forecast",
        norkystCols: ["Horizon", "Result"],
        norkystNote:
          "This is the best result so far. It is one site and one variable, and a backtest, not forecasts issued in advance. Because the archive is more accurate than a real ocean forecast, the live gain is likely smaller.",
      },
      bands: {
        h: "The uncertainty band",
        p: [
          "Every forecast has a band meant to catch 80 percent of measurements. For now the bands are too wide: in the latest run every checked series fell inside its band. A band that always hits says too little about how certain the forecast is. We are working on it.",
        ],
      },
      horizon: {
        h: "Why not 30 days",
        p: [
          "In one test window the forecast lost to a flat line in 21 of 34 time series 30 days ahead. So we only show 48 hours.",
        ],
      },
      algae: {
        h: "Algae and satellites: an honest no",
        p: [
          "We wanted to know whether Sentinel-2 colour indices, chiefly the chlorophyll index NDCI, track the algae counts at one of the sites. We matched the satellite data with 16 weekly algae samples.",
          "With our usual cloud filter only one scene in the whole period could be matched to a sample. With a looser filter 42 of 215 scenes carried a count, giving 17 to 18 pairs per index. Nothing was significant: NDCI against log diatom counts gave r = 0.00, and single bands ranged from -0.16 to +0.36.",
          "Two reasons: too few samples, and the cloud filter removes most of the sampling days. That does not make it impossible, but we cannot promise algae warnings from satellite today.",
        ],
      },
      notClaimed: {
        h: "What we do not claim",
        items: [
          "That the forecast beats the baseline across the board. Over all 378 forecasts it does not.",
          "That the oxygen forecast beats the baseline 48 hours ahead.",
          "That the uncertainty band hits 80 percent in service. It is too wide today.",
          "A 30 day forecast.",
          "Forecasts for sites without current data.",
          "That satellite data predicts algae at these sites today.",
        ],
      },
      earlier: {
        h: "Figures we have withdrawn",
        p: [
          "We used to quote figures from a single test window, including 80.9 percent of measurements inside the uncertainty band and 21 of 43 time series beating the baseline. When we tested over many forecasts they did not hold, so we removed them.",
        ],
      },
    },
    source: "Source: DuxPace, own tests, November and December 2026.",
    cta: "Ask for a forecast for your site",
  },
};

export default function ValidationView({ lang }: { lang: Language }) {
  const c = validationCopy[lang];
  const s = c.sections;
  const no = lang === "no";
  const home = pathFor("home", lang);
  const h2 = "mt-16 text-[length:var(--text-section)] font-bold leading-tight";
  const th = "py-3 pr-6 text-left font-semibold";
  const td = "py-3 pr-6";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: "2026-12-02",
    dateModified: "2026-12-25",
    inLanguage: htmlLang[lang],
    mainEntityOfPage: urlFor("validation", lang),
    image: [`${SITE_URL}/images/satellite/nordfjord-2025-07-16.jpg`],
    author: { "@type": "Organization", name: "DuxPace", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#org` },
  };

  return (
    <Article title={c.title} lead={c.lead} crumbs={[{ name: "DuxPace", href: home }]} lang={lang} route="validation">
      <JsonLd data={jsonLd} />
      {[s.data, s.method].map((sec) => (
        <section key={sec.h}>
          <h2 className={h2}>{sec.h}</h2>
          {sec.p.map((p) => (
            <p key={p} className="mt-4 max-w-[65ch]">{p}</p>
          ))}
        </section>
      ))}

      <section>
        <h2 className={h2}>{s.results.h}</h2>
        <div className="mt-6 max-w-3xl overflow-x-auto">
          <table className="w-full border-t border-rule">
            <caption className="pb-3 text-left text-ink-2">{s.results.ratioCaption}</caption>
            <thead>
              <tr>{s.results.ratioCols.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {RATIOS.map((r) => (
                <tr key={r.group.en}>
                  <th scope="row" className="py-3 pr-6 text-left font-normal">{r.group[lang]}</th>
                  <td className={`${td} font-semibold`}>{no ? r.ratio : r.ratioEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[65ch]">{s.results.ratioNote}</p>
        <div className="mt-10 max-w-3xl overflow-x-auto">
          <table className="w-full border-t border-rule">
            <caption className="pb-3 text-left text-ink-2">{s.results.norkystCaption}</caption>
            <thead>
              <tr>{s.results.norkystCols.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {NORKYST.map((r) => (
                <tr key={r.horizon.en}>
                  <th scope="row" className="py-3 pr-6 text-left font-normal">{r.horizon[lang]}</th>
                  <td className={`${td} font-semibold`}>{r.gain[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[65ch]">{s.results.norkystNote}</p>
      </section>

      {[s.bands, s.horizon, s.algae].map((sec) => (
        <section key={sec.h}>
          <h2 className={h2}>{sec.h}</h2>
          {sec.p.map((p) => (
            <p key={p} className="mt-4 max-w-[65ch]">{p}</p>
          ))}
        </section>
      ))}

      <section className="mt-16 max-w-3xl rounded-[var(--radius-block)] bg-sea p-6 md:p-8">
        <h2 className="text-xl font-bold">{s.notClaimed.h}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {s.notClaimed.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </section>

      <section>
        <h2 className={h2}>{s.earlier.h}</h2>
        {s.earlier.p.map((p) => (
          <p key={p} className="mt-4 max-w-[65ch]">{p}</p>
        ))}
      </section>

      <p className="mt-8 text-sm text-ink-2">{c.source}</p>
      <Link
        href={`${home}#${anchors(lang).contact}`}
        className="mt-10 inline-flex min-h-12 items-center rounded-[var(--radius-control)] bg-magenta px-6 font-semibold text-paper transition-colors duration-150 hover:bg-magenta-dark active:bg-ink"
      >
        {c.cta}
      </Link>
    </Article>
  );
}
