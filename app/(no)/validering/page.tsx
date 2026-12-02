import type { Metadata } from "next";
import ValidationView, { validationCopy } from "../../features/pages/ValidationView";
import { pageMetadata } from "../../lib/meta";

const c = validationCopy.no;
export const metadata: Metadata = pageMetadata({ lang: "no", route: "validation", title: `${c.title} | DuxPace`, description: c.description, type: "article" });

export default function Page() {
  return <ValidationView lang="no" />;
}
