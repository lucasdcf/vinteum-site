import { UnitPage } from "@/app/components/research/ResearchPages";
import { researchMetadata } from "@/lib/research-metadata";
import en from "@/i18n/locales/en.json";

const { title, desc } = en.research.areas.protocol;
export const metadata = researchMetadata("/rd/protocol-infrastructure", title, desc);

export default function Page() {
    return <UnitPage area="protocol" peopleDirectory={process.env.PEOPLE_DIRECTORY_AVAILABLE === "1"} />;
}
