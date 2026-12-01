import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSite } from '@/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export function Layout() {
  const { lang, text } = useSite();
  const { pathname, hash } = useLocation();

  // React Router does not scroll to #anchors: do it after each navigation (e.g. footer "Privacy" link).
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        {text.skip}
      </a>
      <Header lang={lang} text={text} />
      <main id="main">
        <Outlet />
      </main>
      <Footer lang={lang} text={text} />
    </>
  );
}
