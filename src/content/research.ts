export const units = {
    security: { slug: "security-testing", projects: ["fuzzing", "mutation", "ai"] },
    protocol: { slug: "protocol-infrastructure", projects: ["ipc", "floresta", "validation"] },
    network: { slug: "network-privacy", projects: ["observation", "clustering", "privacy"] },
    quantum: { slug: "post-quantum", projects: ["signing", "devices", "aggregation"] },
} as const;

export type Area = keyof typeof units;
export type Project = (typeof units)[Area]["projects"][number];
export const technicalUnits = ["security", "protocol", "network"] as const;
export const areas = [...technicalUnits, "quantum"] as const;
export const researchCall = "/rd/open-research-call";
export const areaHref = (area: Area) => `/rd/${units[area].slug}`;
export const selectedWork = [
    ["fuzzing", "security"], ["mutation", "security"], ["ipc", "protocol"], ["observation", "network"],
] as const;
export const projectLinks: Partial<Record<Project, string>> = {
    fuzzing: "https://github.com/bitcoinfuzz/bitcoinfuzz",
    mutation: "https://github.com/brunoerg/bcore-mutation",
    floresta: "https://github.com/getfloresta/Floresta",
    ipc: "https://github.com/bitcoin/bitcoin/tree/master/src/ipc",
};
export const institutions = ["usp", "unicamp"] as const;

export interface ResearchIdea {
    id: string;
    area: Area;
    tags?: readonly string[];
    detail?: boolean;
    references?: readonly { label: string; href: string }[];
}

export const ideas: readonly ResearchIdea[] = [
    { id: "differential-testing", area: "security", detail: true, tags: ["fuzzing"] },
    { id: "fuzzing-coverage", area: "security", tags: ["fuzzing"] },
    { id: "ai-assisted-review", area: "security" },
    { id: "constrained-verification", area: "protocol" },
    { id: "ipc-observation", area: "protocol", tags: ["ipc"] },
    { id: "validation-apis", area: "protocol" },
    { id: "protocol-invariants", area: "protocol" },
    { id: "peer-observation", area: "network" },
    { id: "electrum-reliability", area: "network" },
    { id: "clustering-uncertainty", area: "network" },
    { id: "privacy-over-time", area: "network" },
    { id: "signing-state", area: "quantum" },
    { id: "hash-based-signatures", area: "quantum" },
    { id: "proof-based-aggregation", area: "quantum" },
];
