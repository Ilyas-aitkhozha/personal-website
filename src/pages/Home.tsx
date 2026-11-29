import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { pathFor, useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';

export function Home() {
  const { lang, text } = useSite();
  usePageMeta(text.titles.home, text, lang);
  return (
    <section className="home-page">
      <div className="home-grid">
        <div className="home-photo-wrap">
          <img
            className="home-photo"
            src="/photo.jpg"
            alt={text.home.photoAlt}
            width="640"
            height="800"
            loading="eager"
          />
        </div>
        <div className="home-copy reveal">
          <p className="eyebrow">{text.home.label}</p>
          <h1>
            {text.home.name.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </h1>
          <p className="role">{text.home.role}</p>
          <p className="intro">{text.home.intro}</p>
          <div className="button-row">
            <Link className="button button-dark" to={pathFor(lang, 'experience')}>
              {text.home.buttons.experience}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-light" to={pathFor(lang, 'contact')}>
              {text.home.buttons.contact}
            </Link>
          </div>
        </div>
      </div>
      <div className="facts-strip reveal">
        {text.home.facts.map((fact) => (
          <div key={fact}>{fact}</div>
        ))}
      </div>
    </section>
  );
}
