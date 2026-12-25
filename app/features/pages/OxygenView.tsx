import Link from "next/link";
import { htmlLang, pathFor, SITE_URL, urlFor, type Language } from "../../lib/data/content";
import { anchors } from "../../shared/components/Header";
import JsonLd from "../../shared/components/JsonLd";
import Article from "./Article";

const SOURCES = [
  { id: 1, label: "Lovdata: akvakulturdriftsforskriften", url: "https://lovdata.no/dokument/SF/forskrift/2008-06-17-822" },
  { id: 2, label: "Remen mfl. 2016, Aquaculture 464", url: "https://agris.fao.org/search/fr/records/65df071c7c7033e84bec940b" },
  { id: 3, label: "Remen 2012, doktorgrad, Universitetet i Bergen", url: "https://agris.fao.org/search/fr/records/6748de7a7625988a372144a7" },
  { id: 4, label: "Remen mfl. 2013, kritisk oksygennivå og temperatur", url: "https://agris.fao.org/search/fr/records/6748de767625988a3721439a" },
  { id: 5, label: "Remen (HI): Periodisk hypoksi i laksemerder", url: "https://www.sintef.no/contentassets/56ec1cc24ee045b097208bdbedbca757/mette-remen-merdmiljokonferanse_hypoksi.pdf" },
  { id: 6, label: "Aure og Oppedal (HI): merdlengde, tetthet og oksygen", url: "https://www.sintef.no/contentassets/56ec1cc24ee045b097208bdbedbca757/jan-aure-merdmiljokonferanse_merdlengde-tetthet-og-oksygen.pdf" },
  { id: 7, label: "Laksvel, Rapport fra havforskningen 2022-14", url: "https://hi.no/templates/reporteditor/report-pdf?id=57875" },
  { id: 8, label: "Jónsdóttir mfl. 2020, Norsk Fiskeoppdrett", url: "https://www.sintef.no/contentassets/29f559fa43b640549a5c56f36b9d391d/jonsdottir-et-al.-2020-nr.-1.pdf" },
  { id: 9, label: "Oldham, Oppedal og Dempster 2018, Aquaculture Environment Interactions", url: "https://doi.org/10.3354/aei00263" },
  { id: 10, label: "Veterinærinstituttet: Fiskehelserapporten 2025", url: "https://www.vetinst.no/rapporter-og-publikasjoner/rapporter/2026/fiskehelserapporten-2025/_/attachment/inline/363a7595-e0c3-4ee8-87e6-71ba808b4288:b3c8e9bf1ee7902bdc1ab93334e5219666ceabbd/Fiskehelserapporten%202025.pdf" },
  { id: 11, label: "Mattilsynet: algeoppblomstring, forebygging og beredskap", url: "https://www.mattilsynet.no/fisk-og-akvakultur/fiskevelferd/algeoppblomstring-forebygging-og-beredskap" },
  { id: 12, label: "Mattilsynet: veileder ved avlusingsoperasjoner", url: "https://www.mattilsynet.no/fisk-og-akvakultur/oppdrettsanlegg/veileder-for-dyreholder-ved-avlusingsoperasjoner-pa-fisk" },
];

type Section = { h: string; p: string[] };

export const oxygenCopy: Record<Language, { title: string; description: string; lead: string; sections: Section[]; duxH: string; dux: string; duxLink: string; sourcesH: string; cta: string }> = {
  no: {
    title: "Lavt oksygen i merden",
    description:
      "Hva forskningen sier om oksygen og laks i merd: når det blir for lavt, hvorfor oksygenet faller, når det er verst, hva oppdrettere gjør, og hva regelverket krever.",
    lead: "Når oksygenet blir for lavt, hvorfor det faller, når det er verst, og hva du kan gjøre. Sist oppdatert 2. desember 2026.",
    sections: [
      {
        h: "Hvor lavt er for lavt",
        p: [
          "Grensen avhenger av temperaturen. I forsøk i kar lå det kritiske nivået for laks på 30 prosent luftmetning ved 6 °C, 39 prosent ved 12 °C, 47 prosent ved 16 °C og 55 prosent ved 18 °C, og fisken vente seg ikke til lavt oksygen [4]. For full appetitt trengte fisken 42 til 76 prosent metning mellom 7 og 19 °C [2].",
          "Ved 16 °C ga 50 til 60 prosent metning stressrespons, og en gruppe på 40 prosent fikk høye kortisolnivåer og dødelighet [5]. I merd er det grunn til å legge inn margin over tallene fra karforsøk [3]. Under 7 °C er lav oksygenmetning sjelden et problem, mens det over 19 °C kan være vanskelig å gi fisken nok oksygen uten å tilsette ekstra [7].",
          "Prosent og milligram er ikke det samme: vann som er 100 prosent mettet inneholder mer oksygen per liter når det er kaldt enn når det er varmt [7].",
        ],
      },
      {
        h: "Hvorfor oksygenet faller",
        p: [
          "Varmere vann holder mindre oksygen, samtidig som fisken trenger mer [10]. Lav metning i merd skyldes fiskens eget forbruk, ofte sammen med høy temperatur, høy tetthet, store merder og redusert vanngjennomstrømning [5]. I en sommerstudie ble de laveste verdiene målt i de største merdene [9].",
          "Luseskjørt kan redusere vannutskiftningen inne i merden. I én måleserie var laveste verdi innenfor skjørtet 51 prosent, mot over 90 prosent utenfor [8]. Sjiktning med ferskere vann øverst påvirker også utskiftningen [8]. På lengre sikt har flere vestlandsfjorder hatt en nedgang i dypvannsoksygen på rundt 15 prosent de siste 30 årene [10].",
        ],
      },
      {
        h: "Når det er verst",
        p: [
          "Lavt oksygen er først og fremst et problem om sommeren og høsten [3]. Gjennom døgnet var oksygenet lavest tidlig om morgenen, og det sank med dypet [9]. I merden er metningen oftest lavest på dypet med mest biomasse, når strømmen er svakest [7].",
        ],
      },
      {
        h: "Hva oppdrettere gjør",
        p: [
          "Måling: oksygen måles daglig på 3, 5 og 15 meter og på største merddyp etter NS 9417, og ideelt sett logges det kontinuerlig [7].",
          "Ved algeoppblomstring anbefaler Mattilsynet å senke merdene, bruke luseskjørt og stanse fôringen midlertidig, og å vurdere å utsette planlagt håndtering og behandling [11]. Aktiv oksygenering er et av tiltakene Veterinærinstituttet nevner for å tilpasse seg varmere sjø [10].",
          "Avlusing i lukket brønn er en kjent risiko. I et tilfelle Mattilsynet beskriver falt metningen under 25 prosent straks fisken var lastet inn i brønnbåten [12].",
        ],
      },
      {
        h: "Hva regelverket krever",
        p: [
          "Akvakulturdriftsforskriften sier at oksygenmetning og andre vannparametere som kan ha vesentlig betydning for fiskens velferd, skal måles systematisk (§ 22). Under trenging skal oksygennivået kontrolleres med egnet måleutstyr (§ 28), og anlegg skal ha alarm ved svikt i oksygentilførsel (§ 21) [1]. Forskriften setter ingen tallgrense for oksygen.",
        ],
      },
    ],
    duxH: "Hvor DuxPace kommer inn",
    dux: "Vi varsler oksygen, temperatur og saltholdighet 48 timer frem for lokaliteter med sensorer i merden, per målt dyp, med et usikkerhetsbånd. Målet er at du ser et fall komme før det skjer. For oksygen er vi ikke der ennå: varselet slår foreløpig ikke det enkleste alternativet 48 timer frem. Hvor godt varselet har truffet, og hvor det ikke holder, står på testsiden.",
    duxLink: "Se hvordan vi testet varselet",
    sourcesH: "Kilder",
    cta: "Be om et varsel for din lokalitet",
  },
  en: {
    title: "Low oxygen in sea pens",
    description:
      "What research says about oxygen and salmon in sea pens: when it gets too low, why oxygen drops, when it is worst, what farmers do, and what Norwegian rules require.",
    lead: "When oxygen gets too low, why it drops, when it is worst, and what you can do. Last updated 2 December 2026.",
    sections: [
      {
        h: "How low is too low",
        p: [
          "The limit depends on temperature. In tank trials the critical level for salmon was 30 percent air saturation at 6 °C, 39 percent at 12 °C, 47 percent at 16 °C and 55 percent at 18 °C, and fish did not adapt to low oxygen [4]. For full appetite fish needed 42 to 76 percent saturation between 7 and 19 °C [2].",
          "At 16 °C, 50 to 60 percent saturation triggered a stress response, and a group at 40 percent had high cortisol and mortality [5]. In sea pens there is reason to add a margin above tank figures [3]. Below 7 °C low saturation is rarely a problem, while above 19 °C it can be hard to give fish enough oxygen without adding it [7].",
          "Percent and milligrams are not the same: water at 100 percent saturation holds more oxygen per litre when it is cold than when it is warm [7].",
        ],
      },
      {
        h: "Why oxygen drops",
        p: [
          "Warmer water holds less oxygen while fish need more [10]. Low saturation in pens comes from the fish's own consumption, often together with high temperature, high density, large pens and reduced water flow [5]. In one summer study the lowest values were measured in the largest pens [9].",
          "Lice skirts can reduce water exchange inside the pen. In one measurement series the lowest value inside the skirt was 51 percent, against over 90 percent outside [8]. Stratification with fresher water on top also affects exchange [8]. Over the longer term, several west coast fjords have seen deep water oxygen fall by about 15 percent in 30 years [10].",
        ],
      },
      {
        h: "When it is worst",
        p: [
          "Low oxygen is mainly a problem in summer and autumn [3]. Over the day, oxygen was lowest in the early morning and fell with depth [9]. In the pen, saturation is usually lowest at the depth with most biomass when the current is weakest [7].",
        ],
      },
      {
        h: "What farmers do",
        p: [
          "Monitoring: oxygen is measured daily at 3, 5 and 15 metres and at maximum pen depth under NS 9417, and ideally logged continuously [7].",
          "During algal blooms the Norwegian Food Safety Authority advises lowering the pens, using lice skirts and pausing feeding, and considering postponing planned handling and treatment [11]. Active oxygenation is one of the measures the Norwegian Veterinary Institute lists for adapting to warmer seas [10].",
          "Delousing in a closed well is a known risk. In one case described by the Food Safety Authority, saturation fell below 25 percent as soon as the fish were loaded into the well boat [12].",
        ],
      },
      {
        h: "What the rules require",
        p: [
          "The Norwegian aquaculture operations regulation says oxygen saturation and other water parameters that matter for fish welfare must be measured systematically (§ 22). During crowding the oxygen level must be checked with suitable equipment (§ 28), and farms must have an alarm for failure of oxygen supply (§ 21) [1]. The regulation sets no numeric oxygen limit.",
        ],
      },
    ],
    duxH: "Where DuxPace fits",
    dux: "We forecast oxygen, temperature and salinity 48 hours ahead for sites with sensors in the pens, per measured depth, with an uncertainty band. The aim is that you see a drop coming before it happens. For oxygen we are not there yet: the forecast does not yet beat the simplest baseline 48 hours ahead. How well the forecast has done, and where it falls short, is on the test page.",
    duxLink: "See how we tested the forecast",
    sourcesH: "Sources",
    cta: "Ask for a forecast for your site",
  },
};

export default function OxygenView({ lang }: { lang: Language }) {
  const c = oxygenCopy[lang];
  const home = pathFor("home", lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    inLanguage: htmlLang[lang],
    mainEntityOfPage: urlFor("oxygen", lang),
    image: [`${SITE_URL}/images/satellite/nordfjord-2025-07-16.jpg`],
    author: { "@type": "Organization", name: "DuxPace", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#org` },
    citation: SOURCES.map((s) => s.url),
  };

  return (
    <Article title={c.title} lead={c.lead} crumbs={[{ name: "DuxPace", href: home }]} lang={lang} route="oxygen">
      <JsonLd data={jsonLd} />
      {c.sections.map((s) => (
        <section key={s.h}>
          <h2 className="mt-14 text-[length:var(--text-section)] font-bold leading-tight">{s.h}</h2>
          {s.p.map((p) => (
            <p key={p} className="mt-4 max-w-[65ch]">{p}</p>
          ))}
        </section>
      ))}

      <section className="mt-14 max-w-3xl rounded-[var(--radius-block)] bg-sea p-6 md:p-8">
        <h2 className="text-xl font-bold">{c.duxH}</h2>
        <p className="mt-3">{c.dux}</p>
        <Link href={pathFor("validation", lang)} className="link mt-3 inline-flex min-h-11 items-center font-medium">
          {c.duxLink}
        </Link>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold">{c.sourcesH}</h2>
        <ol className="mt-3 max-w-3xl space-y-1">
          {SOURCES.map((s) => (
            <li key={s.id}>
              <span className="tabular text-ink-2">[{s.id}]</span>{" "}
              <a href={s.url} rel="noopener noreferrer" className="link">{s.label}</a>
            </li>
          ))}
        </ol>
      </section>

      <Link
        href={`${home}#${anchors(lang).contact}`}
        className="mt-12 inline-flex min-h-12 items-center rounded-[var(--radius-control)] bg-magenta px-6 font-semibold text-paper transition-colors duration-150 hover:bg-magenta-dark active:bg-ink"
      >
        {c.cta}
      </Link>
    </Article>
  );
}
