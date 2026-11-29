import { useLocation, useNavigate } from 'react-router-dom';
import type { SiteContent } from '@/content/types';
import { languages, type Lang } from '@/i18n';

type Props = { lang: Lang; text: SiteContent; onChange: () => void };

export function LanguageSwitcher({ lang, text, onChange }: Props) {
  const location = useLocation();
  const navigate = useNavigate();

  const changeLanguage = (next: Lang) => {
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* localStorage can be unavailable */
    }
    const parts = location.pathname.split('/');
    parts[1] = next;
    navigate(parts.join('/') || `/${next}`, { replace: true });
    onChange();
  };

  return (
    <div className="language-switcher" aria-label={text.langLabel}>
      {languages.map((option, index) => (
        <span key={option}>
          <button
            className={lang === option ? 'lang-button selected' : 'lang-button'}
            onClick={() => changeLanguage(option)}
          >
            {text.languageOptions[option]}
          </button>
          {index < languages.length - 1 && <span className="lang-divider">|</span>}
        </span>
      ))}
    </div>
  );
}
