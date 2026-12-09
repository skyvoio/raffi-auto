import type { ComponentType } from 'react';
import { Footer, Header } from '@/components/site';
import { NAV, type PageKey } from '@/lib/site';
import Home from '@/pages/home';
import About from '@/pages/about';
import Estimates from '@/pages/estimates';
import Gallery from '@/pages/gallery';
import Feedback from '@/pages/feedback';
import Contact from '@/pages/contact';

const PAGES: Record<PageKey, ComponentType> = {
  index: Home,
  about: About,
  estimates: Estimates,
  gallery: Gallery,
  feedback: Feedback,
  contact: Contact,
};

function currentPage(): PageKey {
  const fromBody = document.body.dataset.page as PageKey | undefined;
  if (fromBody && fromBody in PAGES) return fromBody;
  const file = window.location.pathname.split('/').pop()?.replace('.html', '') || 'index';
  return (NAV.find((n) => n.key === file)?.key ?? 'index') as PageKey;
}

function App() {
  const page = currentPage();
  const Page = PAGES[page];
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header page={page} overlay />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
    </>
  );
}

export default App;
