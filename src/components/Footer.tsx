import { Link } from 'react-router-dom';
import type { SiteContent } from '@/content/types';
import { pathFor, type Lang } from '@/i18n';

type Props = { lang: Lang; text: SiteContent };

export function Footer({ lang, text }: Props) {
  const [copyright, privacy] = text.footer.split(' · ');
  return (
    <footer className="site-footer">
      <span>{copyright}</span>
      <Link to={pathFor(lang, 'contact') + '#privacy'}>{privacy}</Link>
    </footer>
  );
}
