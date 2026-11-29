import { useEffect } from 'react';
import type { SiteContent } from '@/content/types';
import type { Lang } from '@/i18n';

export function usePageMeta(title: string, text: SiteContent, lang: Lang) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${title} — Ilyas Aitkhozha`;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute('content', text.meta.description);
  }, [lang, text, title]);
}
