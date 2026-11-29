import { ArrowUpRight } from 'lucide-react';
import { useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageIntro } from '@/components/PageIntro';

export function Experience() {
  const { lang, text } = useSite();
  const x = text.experience;
  usePageMeta(text.titles.experience, text, lang);
  return (
    <section className="page-shell">
      <PageIntro label={x.label} heading={x.heading} />
      <div className="experience-layout">
        <article className="work-block reveal">
          <h2>{x.workHeading}</h2>
          <h3>{x.job}</h3>
          <ul>
            {x.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
        <div className="side-stack">
          <article className="project-card reveal">
            <p className="block-kicker">{x.projectsHeading}</p>
            <h2>{x.projectName}</h2>
            <p className="project-meta">{x.projectMeta}</p>
            <p className="project-role">{x.role}</p>
            <p>{x.text}</p>
            <div className="tags">
              {x.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a className="text-link" href={x.linkUrl} target="_blank" rel="noopener noreferrer">
              {x.link}
              <ArrowUpRight size={16} />
            </a>
          </article>
          <article className="certificate reveal">
            <p className="block-kicker">{x.certHeading}</p>
            <p>{x.cert}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
