"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ideas } from "@/content/research";
import { ResearchCTA } from "./ResearchLayout";
import styles from "./research.module.css";

export function ApplicationDialog({ topic, onClose }: { topic: string; onClose: () => void }) {
    const { t } = useLanguage();
    const dialog = useRef<HTMLDialogElement>(null);
    const close = useRef<HTMLButtonElement>(null);
    const next = useRef<HTMLParagraphElement>(null);
    const [preview, setPreview] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const a = (key: string) => t(`research.application.${key}`);

    useEffect(() => {
        const element = dialog.current;
        if (!element) return;
        const trigger = document.activeElement;
        const overflow = document.body.style.overflow;
        element.showModal();
        close.current?.focus();
        document.body.style.overflow = "hidden";
        return () => {
            element.close();
            document.body.style.overflow = overflow;
            if (trigger instanceof HTMLElement) trigger.focus();
        };
    }, []);

    useEffect(() => {
        if (preview) next.current?.focus();
    }, [preview]);

    function previewNext(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = new FormData(form);
        const missing = ["university", "question"].filter(name => !String(fields.get(name) ?? "").trim());
        setErrors(missing);
        if (missing.length) {
            setPreview(false);
            const field = form.elements.namedItem(missing[0]);
            if (field instanceof HTMLElement) field.focus();
            return;
        }
        setPreview(true);
    }

    return (
        <dialog ref={dialog} className={styles.dialog} aria-labelledby="application-title" onCancel={(event) => {
            event.preventDefault();
            onClose();
        }}>
            <button type="button" ref={close} className={styles.close} onClick={onClose} aria-label={a("close")}>×</button>
            <div className={styles.eyebrow}>{a("label")}</div>
            <h2 id="application-title">{a("title")}</h2>
            <p>{a("desc")}</p>

            <form className={styles.form} onSubmit={previewNext} onChange={(event) => {
                setPreview(false);
                const field = event.target;
                if ((field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && field.value.trim()) {
                    setErrors(current => current.filter(name => name !== field.name));
                }
            }} noValidate>
                <div className={styles.formRow}>
                    <label>
                        <span>{a("level")}</span>
                        <select name="level" className={styles.field} required>
                            {["undergrad", "masters", "phd"].map(key => <option value={key} key={key}>{a(key)}</option>)}
                        </select>
                    </label>
                    <label>
                        <span>{a("status")}</span>
                        <select name="status" className={styles.field} required>
                            {["enrolled", "prospective"].map(key => <option value={key} key={key}>{a(key)}</option>)}
                        </select>
                    </label>
                </div>
                <label>
                    <span>{a("university")}</span>
                    <input name="university" className={styles.field} placeholder={a("universityHint")} required
                        aria-invalid={errors.includes("university")} aria-describedby={errors.includes("university") ? "university-error" : undefined} />
                    {errors.includes("university") && <span id="university-error" className={styles.error}>{a("required")}</span>}
                </label>
                <label>
                    <span>{a("topic")}</span>
                    <select name="topic" className={styles.field} defaultValue={topic} required>
                        <option value="own">{a("own")}</option>
                        {ideas.map(idea => <option key={idea.id} value={idea.id}>{t(`research.ideas.${idea.id}.title`)}</option>)}
                    </select>
                </label>
                <label>
                    <span>{t("research.call.question")}</span>
                    <textarea name="question" className={styles.field} placeholder={a("questionHint")} required
                        aria-invalid={errors.includes("question")} aria-describedby={errors.includes("question") ? "question-error" : undefined} />
                    {errors.includes("question") && <span id="question-error" className={styles.error}>{a("required")}</span>}
                </label>
                <p className={styles.info}>{a("note")}</p>
                <ResearchCTA type="submit">{a("next")}</ResearchCTA>
            </form>
            {preview && <p ref={next} tabIndex={-1} className={styles.next}>{a("nextDesc")}</p>}
        </dialog>
    );
}
