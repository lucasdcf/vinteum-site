"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { areaHref, institutions, researchCall, selectedWork, technicalUnits, units, type Area } from "@/content/research";
import { ProjectCard, ResearchCard, ResearchCTA, ResearchHero, ResearchLink, SectionHeading } from "./ResearchLayout";
import styles from "./research.module.css";

export function ResearchLanding() {
    const { t, locale } = useLanguage();
    const titleEnd = t("research.landing.titleEnd");
    return (
        <div className={styles.page} lang={locale === "BR" ? "pt-BR" : "en"}>
            <ResearchHero illustrated title={<>{t("research.landing.titleStart")} <span>{t("research.landing.titleAccent")}</span>{titleEnd && <><br className="hidden sm:block" /> {titleEnd}</>}</>} description={t("research.landing.desc")}>
                <ResearchCTA href={researchCall}>{t("research.landing.openCall")}</ResearchCTA>
                <Link className={styles.secondary} href="/funding">{t("research.landing.support")} <span aria-hidden="true">↗</span></Link>
            </ResearchHero>

            <section className={styles.section} id="technical-units">
                <SectionHeading label={t("research.landing.unitsLabel")} title={t("research.landing.unitsTitle")} caption={t("research.landing.unitsDesc")} />
                <div className={styles.cards}>
                    {technicalUnits.map((area, index) => (
                        <ResearchCard key={area} title={t(`research.areas.${area}.title`)} description={t(`research.areas.${area}.desc`)}>
                            <span className={styles.unitIcon} aria-hidden="true">{["◎", "⎇", "◇"][index]}</span>
                            <ResearchLink href={areaHref(area)}>{t("research.landing.unitLink")}</ResearchLink>
                        </ResearchCard>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading label={t("research.landing.program")} title={t("research.landing.programTitle")} />
                <div className={`${styles.banner} ${styles.arc}`}>
                    <div className={styles.eyebrow}>{t("research.areas.quantum.title")}</div>
                    <h3>{t("research.landing.quantumTitle")}</h3>
                    <p>{t("research.landing.quantumDesc")}</p>
                    <ResearchLink href={areaHref("quantum")}>{t("research.landing.quantumLink")}</ResearchLink>
                </div>
            </section>

            <section className={`${styles.section} ${styles.split}`}>
                <div>
                    <div className={styles.eyebrow}>{t("research.landing.diagramLabel")}</div>
                    <h2>{t("research.landing.diagramTitle")}</h2>
                    <p>{t("research.landing.diagramDesc")}</p>
                </div>
                <figure className={styles.diagram} aria-label={t("research.landing.diagramLabel")}>
                    <figcaption><strong>{t("research.landing.research")}</strong><div>{t("research.landing.methods")}</div></figcaption>
                    <ul>{technicalUnits.map((area) => <li key={area}><Link href={areaHref(area)}>{t(`research.areas.${area}.title`)}</Link></li>)}</ul>
                </figure>
            </section>

            <section className={styles.section}>
                <SectionHeading label={t("research.unit.work")} title={t("research.landing.workTitle")} caption={t("research.landing.workDesc")} />
                <div className={`${styles.cards} ${styles.four}`}>
                    {selectedWork.map(([project, area]) => <ProjectCard key={project} project={project} area={area} />)}
                </div>
            </section>

            <section className={styles.section}>
                <div className={`${styles.banner} ${styles.greenBanner} ${styles.split}`}>
                    <div>
                        <div className={styles.eyebrow}>{t("research.call.title")}</div>
                        <h2>{t("research.landing.callTitle")}</h2>
                        <p>{t("research.landing.callDesc")}</p>
                    </div>
                    <div><ResearchCTA href={researchCall}>{t("research.landing.callLink")}</ResearchCTA></div>
                </div>
            </section>
        </div>
    );
}

export function UnitPage({ area, peopleDirectory }: { area: Area; peopleDirectory: boolean }) {
    const { t, locale } = useLanguage();
    const prefix = `research.areas.${area}`;
    const focusKeys = ["focus1", "focus2", "focus3", "focus4"];
    const isQuantum = area === "quantum";
    return (
        <div className={`${styles.page} ${styles.unitPage}`} lang={locale === "BR" ? "pt-BR" : "en"}>
            <ResearchHero title={t(`${prefix}.title`)} description={t(`${prefix}.desc`)}>
                <span className={styles.pill}>{t(isQuantum ? "research.landing.program" : "research.unit.label")}</span>
                {focusKeys.slice(0, 2).map(key => <Link key={key} className={styles.pill} href="#technical-focus">{t(`${prefix}.${key}`)}</Link>)}
            </ResearchHero>

            <section className={styles.section} id="technical-focus">
                <div className={styles.split}>
                    <h2 className={styles.focusHeading}>{t("research.unit.focus")}</h2>
                    <div><p className={styles.lead}>{t(`${prefix}.mission`)}</p><p>{t("research.unit.shared")}</p></div>
                </div>
                <ul className={styles.focus}>
                    {focusKeys.map(key => <li key={key}>{t(`${prefix}.${key}`)}</li>)}
                </ul>
            </section>

            <section className={styles.section} id="selected-work">
                <SectionHeading title={t("research.unit.work")} caption={t("research.unit.workDesc")} />
                <div className={styles.cards}>
                    {units[area].projects.map((project) => <ProjectCard key={project} project={project} />)}
                </div>
            </section>

            {isQuantum && (
                <section className={styles.section}>
                    <SectionHeading title={t("research.unit.collaboration")} caption={t("research.unit.collabDesc")} />
                    <div className={`${styles.cards} ${styles.two}`}>
                        {institutions.map(id => <ResearchCard key={id} label={t("research.unit.brazil")} title={t(`research.institutions.${id}.title`)} description={t(`research.institutions.${id}.desc`)} />)}
                    </div>
                </section>
            )}

            <section className={`${styles.section} ${styles.people}`}>
                <div className={styles.split}>
                    <div>
                        <h2>{t("research.unit.people")}</h2>
                        <p>{t(peopleDirectory ? "research.unit.peopleDesc" : "research.unit.peopleFallbackDesc")}</p>
                    </div>
                    <div><Link className={styles.secondary} href={peopleDirectory ? "/people" : "/about#team"}>
                        {t(peopleDirectory ? "research.unit.peopleLink" : "research.unit.peopleFallback")} <span aria-hidden="true">↗</span>
                    </Link></div>
                </div>
            </section>
        </div>
    );
}

const fundingPaths = {
    fellowship: "/contact",
    grants: "/programs/grants",
    scholarships: researchCall,
} as const;

export function FundingPage() {
    const { t, locale } = useLanguage();
    return (
        <div className={styles.page} lang={locale === "BR" ? "pt-BR" : "en"}>
            <ResearchHero title={<>{t("research.funding.titleStart")}<br className="hidden sm:block" /> <span>{t("research.funding.titleAccent")}</span></>} description={t("research.funding.desc")} />
            <section className={styles.section}>
                <SectionHeading title={t("research.funding.paths")} caption={t("research.funding.pathsDesc")} />
                <div className={`${styles.cards} ${styles.funding}`}>
                    {Object.entries(fundingPaths).map(([kind, href]) => {
                        const key = `research.funding.${kind}`;
                        return <ResearchCard key={kind} title={t(`${key}.title`)} description={t(`${key}.desc`)}>
                            <p>{t(`${key}.more`)}</p>
                            {kind === "fellowship" ? <ResearchCTA href={href}>{t(`${key}.cta`)}</ResearchCTA> : <ResearchLink href={href}>{t(`${key}.cta`)}</ResearchLink>}
                        </ResearchCard>;
                    })}
                </div>
            </section>
        </div>
    );
}
