import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import type { SiteContent } from '@/content/types';
import { pathFor, type Lang } from '@/i18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

type Props = { lang: Lang; text: SiteContent };

export function Header({ lang, text }: Props) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { to: '', label: text.nav.home },
    { to: 'education', label: text.nav.education },
    { to: 'experience', label: text.nav.experience },
    { to: 'beyond', label: text.nav.beyond },
    { to: 'contact', label: text.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to={pathFor(lang, '')}>
          IA<span>.</span>
        </Link>
        <button
          ref={menuButton}
          className="menu-button"
          aria-expanded={open}
          aria-label={open ? text.menuClose : text.menuOpen}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label={text.navLabel}>
          {links.map((link) => {
            const active = location.pathname === pathFor(lang, link.to);
            return (
              <Link
                key={link.to}
                to={pathFor(lang, link.to)}
                className={active ? 'nav-link active' : 'nav-link'}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <LanguageSwitcher lang={lang} text={text} onChange={() => setOpen(false)} />
      </div>
    </header>
  );
}
