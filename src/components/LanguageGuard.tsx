import { Outlet, useParams } from 'react-router-dom';
import { getLang } from '@/i18n';
import { NotFound } from '@/pages/NotFound';

/** Renders the localized pages only for kk, ru and en; any other first segment shows the 404 page (AC-14). */
export function LanguageGuard() {
  const { lang } = useParams();
  return getLang(lang) ? <Outlet /> : <NotFound />;
}
