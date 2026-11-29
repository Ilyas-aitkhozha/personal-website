import { useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageIntro } from '@/components/PageIntro';

export function Beyond() {
  const { lang, text } = useSite();
  const b = text.beyond;
  usePageMeta(text.titles.beyond, text, lang);
  return (
    <section className="page-shell">
      <PageIntro label={b.label} heading={b.heading} />
      <div className="beyond-grid">
        <article className="beyond-card reveal">
          <p className="block-kicker">01</p>
          <h2>{b.hobbiesHeading}</h2>
          <div className="hobby-list">
            {b.hobbies.map((hobby) => (
              <span key={hobby}>{hobby}</span>
            ))}
          </div>
        </article>
        <article className="beyond-card reveal">
          <p className="block-kicker">02</p>
          <h2>{b.activitiesHeading}</h2>
          <p>{b.activities}</p>
        </article>
        <article className="beyond-card wide reveal">
          <p className="block-kicker">03</p>
          <h2>{b.plansHeading}</h2>
          <p>{b.plans}</p>
        </article>
      </div>
    </section>
  );
}
