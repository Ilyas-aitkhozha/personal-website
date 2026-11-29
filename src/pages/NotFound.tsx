import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { content, languages, pathFor, useSite } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';

export function NotFound() {
  const { text } = useSite();
  usePageMeta(text.titles.notFound, text, 'en');
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      {languages.map((language, index) => (
        <div className="not-found-language" key={language} lang={language}>
          {index === 0 ? (
            <h1>{content[language].notFound.heading}</h1>
          ) : (
            <h2>{content[language].notFound.heading}</h2>
          )}
          <Link className="text-link" to={pathFor(language, '')}>
            {content[language].notFound.link}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      ))}
    </section>
  );
}
