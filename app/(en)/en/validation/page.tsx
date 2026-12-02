import type { Metadata } from "next";
import ValidationView, { validationCopy } from "../../../features/pages/ValidationView";
import { pageMetadata } from "../../../lib/meta";

const c = validationCopy.en;
export const metadata: Metadata = pageMetadata({ lang: "en", route: "validation", title: `${c.title} | DuxPace`, description: c.description, type: "article" });

export default function Page() {
  return <ValidationView lang="en" />;
}
