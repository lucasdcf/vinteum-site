"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { areaHref, areas, ideas, type Area, type ResearchIdea } from "@/content/research";
import { ApplicationDialog } from "./ApplicationDialog";
import { ResearchCard, ResearchCTA, ResearchHero, ResearchLink, SectionHeading } from "./ResearchLayout";
import styles from "./research.module.css";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function IdeaCard({ idea, apply }: { idea: ResearchIdea; apply: (topic: string) => void }) {
    const { t } = useLanguage();
    const key = `research.ideas.${idea.id}`;
    const [expanded, setExpanded] = useState(idea.id === ideas[0]?.id);
    return (
        <details className={styles.idea} id={idea.id} open={expanded} onToggle={event => setExpanded(event.currentTarget.open)}>
            <summary>
                <strong>{t(`${key}.title`)}</strong>
                {idea.id !== ideas[0]?.id && <span>{t(`${key}.question`)}</span>}
            </summary>
            <div className={styles.ideaContent}>
                <dl>
                    {(idea.detail ? ["question", "approach", "contribution"] : ["question"]).map(field => (
                        <div key={field}>
                            <dt className={styles.eyebrow}>{t(`research.call.${field}`)}</dt>
                            <dd><p>{t(`${key}.${field}`)}</p></dd>
                        </div>
                    ))}
                </dl>
                {idea.references?.map(ref => <ResearchLink key={ref.href} href={ref.href}>{t(ref.label)}</ResearchLink>)}
                <div className={styles.ideaActions}>
                    <a className={styles.textLink} href={`#${idea.id}`}>{t("research.call.ideaLink")}</a>
                    <ResearchCTA onClick={() => apply(idea.id)}>{t("research.call.proposal")}</ResearchCTA>
                </div>
            </div>
        </details>
    );
}

function ResearchIdeas({ apply }: { apply: (topic: string) => void }) {
    const { t } = useLanguage();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<Area | "all">("all");

    useEffect(() => {
        function openLinkedIdea() {
            const id = window.location.hash.slice(1);
            const element = document.getElementById(id);
            if (element instanceof HTMLDetailsElement) {
                element.open = true;
                element.scrollIntoView({ block: "start" });
            }
        }
        openLinkedIdea();
        window.addEventListener("hashchange", openLinkedIdea);
        return () => window.removeEventListener("hashchange", openLinkedIdea);
    }, []);

    const visible = ideas.filter(idea => {
        if (category !== "all" && idea.area !== category) return false;
        const prefix = `research.ideas.${idea.id}`;
        const fields = [t(`${prefix}.title`), t(`${prefix}.question`), t(`research.areas.${idea.area}.title`), ...(idea.tags ?? [])];
        if (idea.detail) fields.push(t(`${prefix}.approach`), t(`${prefix}.contribution`));
        const haystack = normalize(fields.join(" "));
        return normalize(query.trim()).split(/\s+/).every(term => haystack.includes(term));
    });
    return (
        <section className={styles.section} id="research-ideas">
            <SectionHeading title={t("research.call.ideas")} caption={t("research.call.ideasDesc")} />
            <div className={styles.search}>
                <input className={styles.field} type="search" value={query} onChange={event => setQuery(event.target.value)}
                    placeholder={t("research.call.search")} aria-label={t("research.call.search")} />
                <div className={styles.filters} role="group" aria-label={t("research.call.filters")}>
                    {(["all", ...areas] as const).map(area => (
                        <button type="button" key={area} className={styles.filter} aria-pressed={category === area} onClick={() => setCategory(area)}>
                            {t(`research.call.${area}`)}
                        </button>
                    ))}
                </div>
            </div>
            <p role="status">{!visible.length && t("research.call.empty")}</p>
            {areas.map(area => {
                const group = visible.filter(idea => idea.area === area);
                if (!group.length) return null;
                return (
                    <div className={styles.ideaGroup} key={area}>
                        <h3><Link href={areaHref(area)}>{t(`research.areas.${area}.title`)}</Link></h3>
                        <div>{group.map(idea => <IdeaCard key={idea.id} idea={idea} apply={apply} />)}</div>
                    </div>
                );
            })}
            <p><Link href="/contact" className="underline underline-offset-4">{t("research.call.suggestIdea")}</Link></p>
        </section>
    );
}

export function OpenResearchCall() {
    const { t, locale } = useLanguage();
    const [topic, setTopic] = useState<string | null>(null);
    const c = (key: string) => t(`research.call.${key}`);
    return (
        <div className={`${styles.page} ${styles.callPage}`} lang={locale === "BR" ? "pt-BR" : "en"}>
            <ResearchHero illustrated title={c("title")} description={c("desc")}>
                <ResearchCTA onClick={() => setTopic("own")}>{c("apply")}</ResearchCTA>
                <Link className={styles.secondary} href="#research-ideas">{c("browse")} <span aria-hidden="true">↓</span></Link>
            </ResearchHero>
            <section className={styles.section} aria-label={c("whoLabel")}>
                <div className={`${styles.cards} ${styles.eligibility}`}>
                    {["level", "who", "window"].map(key => <ResearchCard key={key} label={c(`${key}Label`)} title={c(key)} description={c(`${key}Desc`)} />)}
                </div>
                <div className={`${styles.split} mt-6`}>
                    {["enrollment", "supervision"].map(key => <p key={key}><strong>{c(`${key}Title`)}</strong> {c(`${key}Desc`)}</p>)}
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.split}>
                    <h2>{c("agenda")}</h2>
                    <div>
                        <p>{c("agendaDesc")}</p>
                        <ul className={styles.agendaLinks}>
                            {areas.map(area => <li key={area}><ResearchLink href={areaHref(area)}>{t(`research.areas.${area}.title`)}</ResearchLink></li>)}
                        </ul>
                    </div>
                </div>
            </section>

            <ResearchIdeas apply={setTopic} />

            <section className={styles.section}>
                <SectionHeading title={c("how")} caption={c("howDesc")} />
                <div className={styles.cards}>
                    {[1, 2, 3].map(step => <ResearchCard key={step} label={String(step).padStart(2, "0")} title={c(`step${step}.title`)} description={c(`step${step}.desc`)} />)}
                </div>
            </section>
            <section className={styles.section}>
                <div className={`${styles.banner} ${styles.arc} ${styles.finalCall}`}>
                    <h2>{c("finalTitle")}</h2>
                    <p>{c("finalDesc")}</p>
                    <ResearchCTA onClick={() => setTopic("own")}>{c("finalButton")}</ResearchCTA>
                    <p>{c("preview")}</p>
                </div>
            </section>
            {topic !== null && <ApplicationDialog topic={topic} onClose={() => setTopic(null)} />}
        </div>
    );
}
