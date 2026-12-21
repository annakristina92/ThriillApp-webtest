import './App.scss';
import './styles/newsite.scss';
import { Helmet } from 'react-helmet';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header/header';
import Footer from './components/Footer/footer';
import Main from './components/Main/main';
import Teaser from './components/Teaser/teaser';
import About from './components/About/about';
import Repertoire from './components/Repertoire/repertoire';
import Premium from './components/Premium/premium';
import Availability from './components/availability/availability';
import PrivacyPolicy from './components/PrivacyPolicy/privacyPolicy';
import Links from './components/Links/links';
import Books from './components/Books/books';
import { BOOKS, BOOK_AUTHOR, BOOK_SUBTITLE, BOOK_TITLE, bookAmazonUrl, findBook } from './books';
import { jumpTo } from './siteHelpers';
import { I18nProvider, useI18n } from './i18n/i18n';

const SITE_URL = 'https://thriill.com/';
const OG_IMAGE = `${SITE_URL}og-image.png`;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Thriill: Train Your Ear',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'EducationApplication',
  description:
    'Ear-training app that teaches music theory, note reading, and intervals through short interactive drills.',
  url: 'https://thriill.com',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

// The redesigned home page. Everything below renders inside .thriill-site
// (see src/styles/newsite.scss) so it can't clash with the App-level Bootstrap styles.
function HomePage() {
  // When arriving from another page (e.g. the privacy policy) with a section in the
  // URL, scroll to that section once it has rendered; otherwise start at the top.
  const { hash } = useLocation();
  const { lang, t } = useI18n();
  const TITLE = t('META_HOME_TITLE');
  const SHARE_DESCRIPTION = t('META_HOME_DESCRIPTION');
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    jumpTo(target);
  }, [hash]);

  return (
    <div className="thriill-site">
      <Helmet htmlAttributes={{ lang }}>
        <title>{TITLE}</title>
        <meta name="description" content={SHARE_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Thriill" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={SHARE_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={SHARE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(STRUCTURED_DATA)}</script>
        {/* Test copies (e.g. test.thriill.com.annakristina.net) stay out of search results. */}
        {!/(^|\.)thriill\.com$/.test(window.location.hostname) && <meta name="robots" content="noindex" />}
      </Helmet>

      <a className="skip-link" href="#main">{t('SKIP_TO_CONTENT')}</a>
      <Header />
      <main id="main">
        <Main />
        <Teaser />
        <About />
        <Repertoire />
        <Premium />
        <Books />
        <Availability />
      </main>
      <Footer />
    </div>
  );
}

// The privacy policy: same header, footer and dark styling as the home page, so it
// reads as part of the same site rather than a separate legacy page.
function PrivacyPage() {
  const { lang, t } = useI18n();
  useEffect(() => {
    jumpTo(null);
  }, []);

  return (
    <div className="thriill-site">
      <Helmet htmlAttributes={{ lang }}>
        <title>{t('META_PRIVACY_TITLE')}</title>
      </Helmet>
      <a className="skip-link" href="#main">{t('SKIP_TO_CONTENT')}</a>
      <Header home={false} />
      <main id="main">
        <PrivacyPolicy />
      </main>
      <Footer home={false} />
    </div>
  );
}

// The Back to Basics workbook page: the same cards as the home page section, plus more
// about the book. Shared on its own (Instagram, the app, emails), so it has its own
// title, description and Book data for search engines.
const BOOKS_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': BOOKS.map((book) => ({
    '@type': 'Book',
    name: `${BOOK_TITLE}: ${BOOK_SUBTITLE} (${book.edition})`,
    author: { '@type': 'Person', name: BOOK_AUTHOR },
    isbn: book.isbn.replace(/-/g, ''),
    bookFormat: 'https://schema.org/Paperback',
    numberOfPages: 64,
    image: `https://thriill.com${book.cover}`,
    inLanguage: 'en',
  })),
};

function BooksPage() {
  const { lang, t } = useI18n();
  const BOOKS_DESCRIPTION = t('META_BOOKS_DESCRIPTION');
  useEffect(() => {
    jumpTo(null);
  }, []);

  return (
    <div className="thriill-site">
      <Helmet htmlAttributes={{ lang }}>
        <title>{t('META_BOOKS_TITLE')}</title>
        <meta name="description" content={BOOKS_DESCRIPTION} />
        <link rel="canonical" href="https://thriill.com/books" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Back to Basics: Music Theory Workbook" />
        <meta property="og:description" content={BOOKS_DESCRIPTION} />
        <meta property="og:url" content="https://thriill.com/books" />
        <meta property="og:image" content={`https://thriill.com${BOOKS[0].cover}`} />
        <script type="application/ld+json">{JSON.stringify(BOOKS_STRUCTURED_DATA)}</script>
      </Helmet>
      <a className="skip-link" href="#main">{t('SKIP_TO_CONTENT')}</a>
      <Header home={false} />
      <main id="main">
        <Books full />
      </main>
      <Footer home={false} />
    </div>
  );
}

// Short "Get the book" links for the app and social posts: /books/get/abc and
// /books/get/doremi send the visitor straight to the book in their own Amazon store.
// location.replace keeps this page out of the history, so Back from Amazon returns to
// where the visitor came from instead of bouncing them to Amazon again. The link on the
// page is there in case a browser blocks the redirect. Any other edition goes to /books.
function GetBookPage() {
  const { lang, t } = useI18n();
  const book = findBook(useParams().edition);
  const url = book ? bookAmazonUrl(book) : null;

  useEffect(() => {
    if (url) window.location.replace(url);
  }, [url]);

  if (!book) return <Navigate to="/books" replace />;
  return (
    <div className="thriill-site">
      <Helmet htmlAttributes={{ lang }}>
        <title>{`${BOOK_TITLE}: ${t(`BOOK_EDITION_${book.id.toUpperCase()}`)} — Thriill`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p className="get-book">
        <a href={url}>{t('OPENING_AMAZON')}</a>
      </p>
    </div>
  );
}

// The "link in bio" page for social profiles. Not linked from anywhere on the site,
// and kept out of search results; it is only shared directly.
function LinksPage() {
  const { lang, t } = useI18n();
  return (
    <div className="thriill-site">
      <Helmet htmlAttributes={{ lang }}>
        <title>{t('META_LINKS_TITLE')}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Links />
    </div>
  );
}

// Both routes use the redesigned components under src/components. The previous
// design's Particles/Screenshots/ContactDetails components and the old Card component
// are no longer used and were removed as part of the redesign.
function App() {
  return (
    <I18nProvider>
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/get/:edition" element={<GetBookPage />} />
        <Route path="/links" element={<LinksPage />} />
        <Route path="/link" element={<LinksPage />} />
        {/* Any other address (an old bookmark, a typo) goes to the home page instead of a blank page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
    </I18nProvider>
  );
}

export default App;
