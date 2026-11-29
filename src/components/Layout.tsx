import { Outlet } from 'react-router-dom';
import { useSite } from '@/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export function Layout() {
  const { lang, text } = useSite();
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
