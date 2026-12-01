import { OpenResearchCall } from "@/app/components/research/OpenResearchCall";
import { researchMetadata } from "@/lib/research-metadata";
import en from "@/i18n/locales/en.json";

const { title, desc } = en.research.call;
export const metadata = researchMetadata("/rd/open-research-call", title, desc);

export default function Page() {
    return <OpenResearchCall />;
}
