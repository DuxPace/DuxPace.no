import Link from "next/link";
import { htmlLang, pathFor, SITE_URL, urlFor, type Language } from "../../lib/data/content";
import { anchors } from "../../shared/components/Header";
import JsonLd from "../../shared/components/JsonLd";
import Article from "./Article";

// Every figure comes from ml-predictions/docs/pitch_results_2026-11.md. Sites are anonymised on purpose.
const OVERALL = [
  { metric: { no: "Median ferdighet mot referansen", en: "Median skill against the baseline" }, before: "-0,742", after: "+0,009", beforeEn: "-0.742", afterEn: "+0.009" },
  { metric: { no: "Tidsserier som slår referansen", en: "Series that beat the baseline" }, before: "11 av 43", after: "21 av 43", beforeEn: "11 of 43", afterEn: "21 of 43" },
  { metric: { no: "80-prosentbåndet, faktisk dekning", en: "80 percent band, actual coverage" }, before: "76,0 %", after: "80,9 %", beforeEn: "76.0%", afterEn: "80.9%" },
];

const TEMPERATURE = [
  { site: "A", depth: 10, skill: "0,70", skillEn: "0.70" },
  { site: "A", depth: 3, skill: "0,26", skillEn: "0.26" },
  { site: "B", depth: 5, skill: "0,24", skillEn: "0.24" },
  { site: "A", depth: 5, skill: "0,04", skillEn: "0.04" },
  { site: "B", depth: 10, skill: "0,04", skillEn: "0.04" },
  { site: "B", depth: 3, skill: "0,03", skillEn: "0.03" },
  { site: "C", depth: 10, skill: "0,03", skillEn: "0.03" },
];

export const validationCopy = {
  no: {
    title: "Slik testet vi prognosene",
    description:
      "Hvordan DuxPace testet 48-timersvarselet for temperatur, oksygen og saltholdighet ved fem lokaliteter i Nordfjord, hva vi sammenlignet med, og hva som ikke virket.",
    lead: "Hvordan vi testet 48-timersvarselet, hva vi sammenlignet med, og hva som ikke virket. Sist oppdatert 2. desember 2026.",
    sections: {
      data: {
        h: "Dataene",
        p: [
          "Fem oppdrettslokaliteter i Nordfjord med sensorer i merden på 3, 5 og 10 meters dyp, som måler hvert tiende minutt. Vi har opptil fem års data per lokalitet. Til sammen gir det 43 tidsserier for temperatur, oksygen og saltholdighet.",
          "Fire av lokalitetene sluttet å rapportere mellom desember 2025 og mars 2026. Et varsel derfra ville handlet om fortiden, så vi viser i dag varsel bare for den lokaliteten som har ferske data.",
        ],
      },
      method: {
        h: "Metoden",
        p: [
          "Varselet lages på timesdata og starter fra siste faktiske måling. Vi trekker ikke trender ut over perioden modellen er trent på. Horisonten er 48 timer.",
          "Vi måler ferdighet mot det enkleste alternativet en oppdretter har gratis: å anta at vannet de neste 48 timene er som nå. Positiv ferdighet betyr at varselet er bedre enn det. Null betyr like godt, negativ betyr dårligere.",
        ],
      },
      results: {
        h: "Resultatene",
        overallCaption: "Alle 43 tidsserier, 48 timer frem, før og etter to rettelser høsten 2026",
        cols: ["Mål", "Før", "Nå"],
        tempCaption: "Temperatur, 48 timer frem, seriene som slår referansen",
        tempCols: ["Lokalitet", "Dyp", "Ferdighet"],
        tempNote:
          "Sju av femten temperaturserier slår referansen. Lokalitet A og B gjør det på alle tre dyp. Omtrent halvparten av alle seriene slår den ennå ikke, og det er grunnen til at vi ikke oppgir ett treffsikkerhetstall for hele tjenesten.",
      },
      fix: {
        h: "Hva som endret tallene",
        p: [
          "Ikke en ny modell. Varselet startet fra modellens tilpassede nivå i stedet for siste faktiske måling, og over 48 timer var den forskyvningen mesteparten av feilen. Etter at vi rettet det, og sluttet å trekke trenden videre, gikk medianen fra å tape mot referansen i tre av fire serier til å være omtrent like god.",
        ],
      },
      horizon: {
        h: "Hvorfor ikke 30 dager",
        p: [
          "Vi testet 30 dager frem. Der tapte varselet mot en flat linje i 21 av 34 tidsserier, selv etter rettelsene. Derfor viser vi bare 48 timer.",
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
          "Ett treffsikkerhetstall for hele tjenesten.",
          "Et varsel 30 dager frem.",
          "Varsel for lokaliteter uten ferske data.",
          "At satellittdata forutsier alger ved disse lokalitetene i dag.",
          "At 80,9 prosent gjelder hver enkelt serie. Det er et snitt, og enkeltserier spriker.",
        ],
      },
    },
    source: "Kilde: DuxPace, intern testrapport, november 2026.",
    cta: "Be om et varsel for din lokalitet",
  },
  en: {
    title: "How we tested the forecasts",
    description:
      "How DuxPace tested its 48 hour forecast of temperature, oxygen and salinity at five sites in Nordfjord, what it was compared with, and what did not work.",
    lead: "How we tested the 48 hour forecast, what we compared it with, and what did not work. Last updated 2 December 2026.",
    sections: {
      data: {
        h: "The data",
        p: [
          "Five salmon farming sites in Nordfjord with in-pen sensors at 3, 5 and 10 metres, measuring every ten minutes. We hold up to five years of data per site. Together that gives 43 time series of temperature, oxygen and salinity.",
          "Four of the sites stopped reporting between December 2025 and March 2026. A forecast from them would be about the past, so today we show forecasts only for the site with current data.",
        ],
      },
      method: {
        h: "The method",
        p: [
          "The forecast runs on hourly data and starts from the last actual reading. We do not extend trends beyond the period the model was trained on. The horizon is 48 hours.",
          "We measure skill against the simplest option a farmer has for free: assume the water over the next 48 hours stays as it is now. Positive skill means the forecast does better than that. Zero means as good, negative means worse.",
        ],
      },
      results: {
        h: "The results",
        overallCaption: "All 43 time series, 48 hours ahead, before and after two corrections in autumn 2026",
        cols: ["Measure", "Before", "Now"],
        tempCaption: "Temperature, 48 hours ahead, the series that beat the baseline",
        tempCols: ["Site", "Depth", "Skill"],
        tempNote:
          "Seven of fifteen temperature series beat the baseline. Sites A and B do so at all three depths. About half of all series do not yet beat it, which is why we do not quote a single accuracy figure for the service.",
      },
      fix: {
        h: "What changed the numbers",
        p: [
          "Not a new model. The forecast started from the model's fitted level instead of the last actual reading, and over 48 hours that offset was most of the error. Once we fixed it, and stopped extending the trend, the median went from losing to the baseline in three of four series to roughly tying it.",
        ],
      },
      horizon: {
        h: "Why not 30 days",
        p: [
          "We tested 30 days ahead. There the forecast lost to a flat line in 21 of 34 time series, even after the corrections. So we only show 48 hours.",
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
          "A single accuracy figure for the whole service.",
          "A 30 day forecast.",
          "Forecasts for sites without current data.",
          "That satellite data predicts algae at these sites today.",
          "That 80.9 percent holds for every single series. It is a mean, and single series scatter.",
        ],
      },
    },
    source: "Source: DuxPace internal test report, November 2026.",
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
    dateModified: "2026-12-02",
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
            <caption className="pb-3 text-left text-ink-2">{s.results.overallCaption}</caption>
            <thead>
              <tr>{s.results.cols.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {OVERALL.map((r) => (
                <tr key={r.metric.en}>
                  <th scope="row" className="py-3 pr-6 text-left font-normal">{r.metric[lang]}</th>
                  <td className={td}>{no ? r.before : r.beforeEn}</td>
                  <td className={`${td} font-semibold`}>{no ? r.after : r.afterEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 max-w-xl overflow-x-auto">
          <table className="w-full border-t border-rule">
            <caption className="pb-3 text-left text-ink-2">{s.results.tempCaption}</caption>
            <thead>
              <tr>{s.results.tempCols.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {TEMPERATURE.map((r) => (
                <tr key={`${r.site}${r.depth}`}>
                  <td className={td}>{r.site}</td>
                  <td className={td}>{r.depth} m</td>
                  <td className={td}>+{no ? r.skill : r.skillEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[65ch]">{s.results.tempNote}</p>
      </section>

      {[s.fix, s.horizon, s.algae].map((sec) => (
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
