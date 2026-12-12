import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import './App.css';
import HomePage from './HomePage';
import SiteHeader from './SiteHeader';
import ResumePage from './ResumePage';
import SubscribePage from './SubscribePage';
import { DustSpeakersArticlePage, DustSpeakersArticlesPage, DustSpeakersHomePage, DustSpeakersNotFoundPage } from './DustSpeakersPublicSite';
import { isLanguage, languageFromPathname, messages, pathForLanguage } from './lib/i18n';

const ArticlePage = lazy(() => import('./ArticlePage'));
const DustSpeakersApp = lazy(() => import('./DustSpeakersApp'));
const HaroldDemoPage = lazy(() => import('./HaroldDemoPage'));

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function NotFoundPage() {
  const { pathname } = useLocation();
  const text = messages[languageFromPathname(pathname)];

  return (
    <main className="not-found page-container">
      <p className="eyebrow">404</p>
      <h1>{text.pageNotFound}</h1>
      <p>{text.pageMoved}</p>
      <Link className="text-link" to={pathForLanguage('/', languageFromPathname(pathname))}>
        {text.returnToAllArticles}
      </Link>
    </main>
  );
}

function LocalizedHomePage() {
  const { locale } = useParams();
  return locale && !isLanguage(locale) ? <NotFoundPage /> : <HomePage />;
}

function SiteRoutes() {
  const location = useLocation();
  const language = languageFromPathname(location.pathname);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      {location.pathname !== '/resume' && <SiteHeader />}
      <Routes>
        <Route path="/DustSpeakers/*" element={<Suspense fallback={<main className="page-container">Loading DustSpeakers…</main>}><DustSpeakersApp /></Suspense>} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/subscribe" element={<SubscribePage />} />
        <Route path="/:locale/subscribe" element={<SubscribePage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/:locale" element={<LocalizedHomePage />} />
        <Route
          path="/article/:slug"
          element={
            <Suspense
              fallback={
                <main className="article-page page-container" aria-live="polite">
                  {messages[language].loading}
                </main>
              }
            >
              <ArticlePage />
            </Suspense>
          }
        />
        <Route
          path="/:locale/article/:slug"
          element={
            <Suspense
              fallback={
                <main className="article-page page-container" aria-live="polite">
                  {messages[language].loading}
                </main>
              }
            >
              <ArticlePage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

function PersonaBuilderCallbackRedirect() {
  const { search, hash } = useLocation();

  useEffect(() => {
    window.location.replace(`/app/${search}${hash}`);
  }, [search, hash]);

  return null;
}

function DustSpeakersStandaloneRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.gtag?.('event', 'page_view', {
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    const trackLinkClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;
      const destination = new URL(link.href, window.location.origin);
      if (destination.origin !== window.location.origin) return;

      let eventName = '';
      if (destination.pathname === '/app/' || destination.pathname === '/app') eventName = 'archive_cta_click';
      else if (destination.pathname === '/demo/' || destination.pathname === '/demo') eventName = 'demo_cta_click';
      else if (/^\/articles\/[^/]+\/?$/.test(destination.pathname)) eventName = 'article_click';
      if (!eventName) return;

      window.gtag?.('event', eventName, {
        destination: destination.pathname,
        ...(eventName === 'article_click' ? { article_slug: destination.pathname.split('/').filter(Boolean).at(-1) } : {}),
        transport_type: 'beacon',
      });
    };

    document.addEventListener('click', trackLinkClick);
    return () => document.removeEventListener('click', trackLinkClick);
  }, []);

  return (
    <Routes>
      <Route path="/PersonaBuilder/*" element={<PersonaBuilderCallbackRedirect />} />
      <Route path="/" element={<DustSpeakersHomePage />} />
      <Route path="/demo/*" element={<Suspense fallback={<main className="page-container">Loading demo…</main>}><HaroldDemoPage publicStyle /></Suspense>} />
      <Route path="/articles/" element={<DustSpeakersArticlesPage />} />
      <Route path="/articles/:slug/" element={<DustSpeakersArticlePage />} />
      <Route path="/app/*" element={<Suspense fallback={<main className="page-container">Loading archive…</main>}><DustSpeakersApp /></Suspense>} />
      <Route path="/login" element={<Navigate to="/app/" replace />} />
      <Route path="*" element={<DustSpeakersNotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  if (import.meta.env.MODE === 'dustspeakers') {
    return (
      <BrowserRouter>
        <DustSpeakersStandaloneRoutes />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <SiteRoutes />
    </BrowserRouter>
  );
}
