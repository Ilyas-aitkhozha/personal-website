import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { content, getLang, languages, pathFor, type Lang } from '@/i18n';
import { usePageMeta } from '@/hooks/usePageMeta';

function rememberedLang(): Lang | null {
  try {
    return getLang(localStorage.getItem('lang') ?? undefined);
  } catch {
    return null;
  }
}

export function NotFound() {
  const lang: Lang = rememberedLang() ?? 'en';
  const text = content[lang];
  const ordered = [lang, ...languages.filter((l) => l !== lang)];
  usePageMeta(text.titles.notFound, text, lang);
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      {ordered.map((language, index) => (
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
