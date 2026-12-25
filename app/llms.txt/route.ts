import { siteConfig, translations, urlFor } from "../lib/data/content";
import { solutionCopy } from "../features/pages/SolutionView";
import { algaeCopy } from "../features/pages/AlgaeView";
import { validationCopy } from "../features/pages/ValidationView";
import { oxygenCopy } from "../features/pages/OxygenView";

export const dynamic = "force-static";

export function GET() {
  const en = translations.en.meta;
  const body = [
    "# DuxPace",
    "",
    `> ${en.description}`,
    "",
    "DuxPace forecasts water temperature, oxygen and salinity 48 hours ahead for individual salmon farming sites in Norway, from in-pen sensors, with uncertainty bands. Over 378 forecasts the model is about level with persistence; the forecasts it serves beat persistence. In an 82 day backtest at one site, a damped NorKyst800 term cut 48 hour temperature error by 21 percent compared with the same forecast without it. It does not claim to predict algal blooms from satellite.",
    "",
    "## Pages",
    `- [Home (Norwegian)](${urlFor("home", "no")})`,
    `- [Home (English)](${urlFor("home", "en")})`,
    `- [${solutionCopy.en.title}](${urlFor("solution", "en")}): ${solutionCopy.en.description}`,
    `- [${algaeCopy.en.title}](${urlFor("algae", "en")}): ${algaeCopy.en.description}`,
    `- [${validationCopy.en.title}](${urlFor("validation", "en")}): ${validationCopy.en.description}`,
    `- [${oxygenCopy.en.title}](${urlFor("oxygen", "en")}): ${oxygenCopy.en.description}`,
    "",
    "## Contact",
    `- Email: ${siteConfig.email}`,
    `- Address: ${siteConfig.address}`,
    `- LinkedIn: ${siteConfig.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
