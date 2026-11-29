import { useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageIntro } from '@/components/PageIntro';

export function Education() {
  const { lang, text } = useSite();
  usePageMeta(text.titles.education, text, lang);
  return (
    <section className="page-shell">
      <PageIntro label={text.education.label} heading={text.education.heading} />
      <div className="feature-block reveal">
        <p className="block-kicker">{text.education.kicker}</p>
        <p className="feature-text">{text.education.university}</p>
      </div>
      <p className="secondary-line reveal">{text.education.school}</p>
      <div className="section-heading reveal">
        <h2>{text.education.subjectsHeading}</h2>
      </div>
      <div className="subject-grid">
        {text.education.subjects.map((subject, index) => (
          <article className="subject-card reveal" key={subject.title}>
            <span className="card-number">0{index + 1}</span>
            <h3>{subject.title}</h3>
            <p>{subject.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
