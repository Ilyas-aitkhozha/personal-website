import { Navigate } from 'react-router-dom';
import { getLang, type Lang } from '@/i18n';

/** "/" opens the last chosen language, or English (AC-04). */
export function RedirectRoot() {
  let saved: Lang | null = null;
  try {
    saved = getLang(localStorage.getItem('lang') ?? undefined);
  } catch {
    saved = null;
  }
  return <Navigate to={`/${saved ?? 'en'}`} replace />;
}
