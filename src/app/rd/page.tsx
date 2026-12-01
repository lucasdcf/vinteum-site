import { ResearchLanding } from "@/app/components/research/ResearchPages";
import { researchMetadata } from "@/lib/research-metadata";
import en from "@/i18n/locales/en.json";

const { title, desc } = en.research.landing;
export const metadata = researchMetadata("/rd", title, desc);

export default function Page() {
    return <ResearchLanding />;
}
