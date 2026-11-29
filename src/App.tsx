import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { LanguageGuard } from '@/components/LanguageGuard';
import { RedirectRoot } from '@/components/RedirectRoot';
import { Home } from '@/pages/Home';
import { Education } from '@/pages/Education';
import { Experience } from '@/pages/Experience';
import { Beyond } from '@/pages/Beyond';
import { Contact } from '@/pages/Contact';
import { NotFound } from '@/pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RedirectRoot />} />
        <Route element={<Layout />}>
          <Route path="/:lang" element={<LanguageGuard />}>
            <Route index element={<Home />} />
            <Route path="education" element={<Education />} />
            <Route path="experience" element={<Experience />} />
            <Route path="beyond" element={<Beyond />} />
            <Route path="contact" element={<Contact />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
