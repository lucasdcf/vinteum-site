"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { areaHref, projectLinks, type Area, type Project } from "@/content/research";
import { CTAButton } from "../shared/CTAButton";
import styles from "./research.module.css";

export function ResearchLink({ href, children }: { href: string; children: ReactNode }) {
    return <Link className={styles.textLink} href={href}>{children} <span aria-hidden="true">↗</span></Link>;
}

export function ResearchHero({ title, description, illustrated, children }: {
    title: ReactNode;
    description: string;
    illustrated?: boolean;
    children?: ReactNode;
}) {
    return (
        <header className={`${styles.hero} ${illustrated ? styles.illustrated : styles.gridHero}`}>
            <div className={styles.heroInner}>
                <h1>{title}</h1>
                <p>{description}</p>
                {children && <div className={styles.actions}>{children}</div>}
            </div>
        </header>
    );
}

export function SectionHeading({ title, caption, label }: { title: string; caption?: string; label?: string }) {
    return (
        <div className={styles.heading}>
            <div>
                {label && <div className={styles.eyebrow}>{label}</div>}
                <h2>{title}</h2>
            </div>
            {caption && <p>{caption}</p>}
        </div>
    );
}

export function ResearchCard({ label, title, description, children }: {
    label?: string;
    title: string;
    description: string;
    children?: ReactNode;
}) {
    return (
        <article className={styles.card}>
            {label && <div className={styles.eyebrow}>{label}</div>}
            <h3>{title}</h3>
            <p>{description}</p>
            {children}
        </article>
    );
}

export function ProjectCard({ project, area }: { project: Project; area?: Area }) {
    const { t } = useLanguage();
    const prefix = `research.projects.${project}`;
    const href = projectLinks[project];
    return (
        <ResearchCard label={t(`${prefix}.type`)} title={t(`${prefix}.title`)} description={t(`${prefix}.desc`)}>
            {href && <ResearchLink href={href}>{t("research.unit.reference")}</ResearchLink>}
            {area && <ResearchLink href={`${areaHref(area)}#selected-work`}>{t("research.landing.workLink")}</ResearchLink>}
        </ResearchCard>
    );
}

export function ResearchCTA(props: React.ComponentProps<typeof CTAButton>) {
    return <CTAButton {...props} className={`${styles.cta} ${props.className ?? ""}`} />;
}
