import { UnitPage } from "@/app/components/research/ResearchPages";
import { researchMetadata } from "@/lib/research-metadata";
import en from "@/i18n/locales/en.json";

const { title, desc } = en.research.areas.quantum;
export const metadata = researchMetadata("/rd/post-quantum", title, desc);

export default function Page() {
    return <UnitPage area="quantum" peopleDirectory={process.env.PEOPLE_DIRECTORY_AVAILABLE === "1"} />;
}
