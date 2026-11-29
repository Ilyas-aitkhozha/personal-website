import { useParams } from 'react-router-dom';
import { en } from '@/content/en';
import { kk } from '@/content/kk';
import { ru } from '@/content/ru';
import type { SiteContent } from '@/content/types';

export type Lang = 'kk' | 'ru' | 'en';

export const languages: Lang[] = ['kk', 'ru', 'en'];

export const content: Record<Lang, SiteContent> = { kk, ru, en };

export function getLang(value?: string): Lang | null {
  return value && languages.includes(value as Lang) ? (value as Lang) : null;
}

export function useSite(): { lang: Lang; text: SiteContent } {
  const { lang } = useParams();
  const valid = getLang(lang);
  return { lang: valid ?? 'en', text: content[valid ?? 'en'] };
}

export const pathFor = (lang: Lang, page: string) => `/${lang}${page ? `/${page}` : ''}`;
