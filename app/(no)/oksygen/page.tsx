import type { Metadata } from "next";
import OxygenView, { oxygenCopy } from "../../features/pages/OxygenView";
import { pageMetadata } from "../../lib/meta";

const c = oxygenCopy.no;
export const metadata: Metadata = pageMetadata({ lang: "no", route: "oxygen", title: `${c.title} | DuxPace`, description: c.description, type: "article" });

export default function Page() {
  return <OxygenView lang="no" />;
}
