import type { CSSProperties, ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { CaseImageZoom } from "./CaseImageZoom";
import { useCaseAdvance } from "./useCaseAdvance";

export type NarrativeSupport = {
  title: string;
  body: string;
};

export type NarrativeMetric = {
  value: string;
  label: string;
  detail?: string;
};

export type NarrativeSection = {
  code: string;
  label: string;
  body: string;
  bullets?: string[];
  support?: NarrativeSupport[];
  metrics?: NarrativeMetric[];
  media?: Array<{ src: string; alt: string; caption?: string }>;
  mediaClassName?: string;
};

export function CaseNarrative({
  pageClassName,
  title,
  intro,
  tags,
  hero,
  sections,
  nextCase,
}: {
  pageClassName: string;
  title: string;
  intro: string;
  tags: string[];
  hero: ReactNode;
  sections: NarrativeSection[];
  nextCase?: { href: string; label: string };
}) {
  const { lang } = useLang();
  const ru = lang === "ru";
  const nextCaseProgress = useCaseAdvance(nextCase?.href);

  return (
    <CaseImageZoom className={`case-narrative-page ${pageClassName}`}>
      <main className="case-narrative-main">
        <section className="case-narrative-intro">
          <h1 className="case-narrative-intro__title">{title}</h1>
          <p className="case-narrative-intro__body">{intro}</p>
          <ul className="case-narrative-tags" aria-label={ru ? "Теги кейса" : "Case tags"}>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </section>

        <div className="case-narrative-hero">{hero}</div>

        {sections.map((section) => (
          <NarrativeSectionView key={`${section.code}-${section.label}`} section={section} />
        ))}

        <footer className="case-narrative-footer">
          <a href="#work">{ru ? "К кейсам" : "All cases"}</a>
          {nextCase && (
            <a
              className="case-narrative-footer__next"
              href={nextCase.href}
              data-pending={nextCaseProgress > 0 || undefined}
              style={
                {
                  "--case-progress": nextCaseProgress,
                } as CSSProperties
              }
            >
              {nextCase.label}
            </a>
          )}
        </footer>
      </main>
    </CaseImageZoom>
  );
}

function NarrativeSectionView({ section }: { section: NarrativeSection }) {
  return (
    <section className="case-narrative-section">
      <h2>
        {section.code} <span>({section.label})</span>
      </h2>
      <p className="case-narrative-section__body">{section.body}</p>

      {section.bullets && (
        <ul className="case-narrative-list">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}

      {section.support?.map((item) => (
        <div className="case-narrative-support" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}

      {section.metrics && (
        <dl className="case-narrative-metrics">
          {section.metrics.map((metric, index) => (
            <div
              className="case-narrative-metric"
              data-tone={index % 4}
              key={`${metric.value}-${metric.label}`}
            >
              <div className="case-narrative-metric__pill">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
              {metric.detail && <p>{metric.detail}</p>}
            </div>
          ))}
        </dl>
      )}

      {section.media && (
        <div className={`case-narrative-media ${section.mediaClassName ?? ""}`}>
          {section.media.map((media) => (
            <figure key={media.src}>
              <img src={media.src} alt={media.alt} loading="eager" />
              {media.caption && <figcaption>{media.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
