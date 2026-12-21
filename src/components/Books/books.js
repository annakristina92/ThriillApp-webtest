import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, withBold } from '../../siteHelpers';
import { useI18n } from '../../i18n/i18n';
import {
  AMAZON_STORES,
  BOOK_AUTHOR,
  BOOK_SUBTITLE,
  BOOK_TITLE,
  BOOKS,
  BOOKS_ON_AMAZON,
  bookAmazonUrl,
  visitorStore,
} from '../../books';
import { useBookWaitlist, WaitlistForm } from '../BookWaitlist/bookWaitlist';
import './books.scss';

const BOOK_FACTS = ['BOOK_FACT_1', 'BOOK_FACT_2', 'BOOK_FACT_3', 'BOOK_FACT_4'];

// The store's country in the visitor's language ("France", "Frankreich", "フランス"…).
function countryName(code, lang) {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' }).of(code);
  } catch {
    return code;
  }
}

const BookCard = ({ book, store }) => {
  const { t } = useI18n();
  const edition = t(`BOOK_EDITION_${book.id.toUpperCase()}`);
  return (
  <article className="book-card" style={{ '--edition': book.accent }}>
    <a className="book-cover" href={book.sample} target="_blank" rel="noopener noreferrer">
      <img
        src={book.cover}
        alt={t('BOOK_COVER_ALT', { edition })}
        width="695"
        height="900"
        loading="lazy"
      />
    </a>
    <div className="book-body">
      <span className="book-edition">{edition}</span>
      <h3>
        {BOOK_TITLE}
        <span>{BOOK_SUBTITLE}</span>
      </h3>
      <p className="book-notes">{t('BOOK_NOTE_NAMES', { names: book.noteNames })}</p>
      <div className="book-actions">
        <a className="ts-btn ts-btn-small book-sample" href={book.sample} target="_blank" rel="noopener noreferrer">
          {t('LOOK_INSIDE')}
        </a>
        {BOOKS_ON_AMAZON && (
          <a
            className="ts-btn ts-btn-primary ts-btn-small"
            href={bookAmazonUrl(book, store)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('BUY_ON', { store: store.domain })}
          </a>
        )}
      </div>
    </div>
  </article>
  );
};

// Waitlist until the books are on Amazon; afterwards a small store picker, in case the
// visitor's country was guessed wrong (a VPN, or living abroad).
const BooksFooter = ({ store, setStore }) => {
  const waitlist = useBookWaitlist();
  const { lang, t } = useI18n();
  if (BOOKS_ON_AMAZON) {
    return (
      <p className="books-store">
        <label htmlFor="books-store">{t('AMAZON_STORE')}</label>{' '}
        <select
          id="books-store"
          value={store.domain}
          onChange={(e) => setStore(AMAZON_STORES.find((s) => s.domain === e.target.value))}
        >
          {AMAZON_STORES.map((s) => (
            <option key={s.domain} value={s.domain}>
              {s.domain} ({countryName(s.countries[0], lang)})
            </option>
          ))}
        </select>
      </p>
    );
  }
  if (!waitlist.enabled) return null;
  return (
    <div className="books-waitlist">
      <span className="books-soon">{t('COMING_SOON_AMAZON')}</span>
      {waitlist.status === 'done' ? (
        <p className="waitlist-done" role="status">
          {t('WAITLIST_DONE')}
        </p>
      ) : (
        <WaitlistForm waitlist={waitlist} id="books-waitlist-email" label={t('WAITLIST_LABEL')} />
      )}
    </div>
  );
};

// `full` is the /books page: the same cards with more about the workbook. Without it,
// the compact section on the home page.
const Books = ({ full = false }) => {
  const [store, setStore] = useState(visitorStore);
  const Heading = full ? 'h1' : 'h2';
  const { t } = useI18n();

  return (
    <section className={`books${full ? ' books-full' : ''}`} id="books">
      <div className="ts-container">
        <Reveal as={Heading}>{t('BOOKS_TITLE')}</Reveal>
        <Reveal as="p" className="books-sub">{t('BOOKS_SUB')}</Reveal>
        {t('BOOKS_IN_ENGLISH') && <p className="books-language">{withBold(t('BOOKS_IN_ENGLISH'))}</p>}

        <Reveal className="books-grid">
          {BOOKS.map((book) => (
            <BookCard key={book.id} book={book} store={store} />
          ))}
        </Reveal>

        <BooksFooter store={store} setStore={setStore} />

        {full ? (
          <div className="books-details">
            <div>
              <h2>{t('BOOKS_INSIDE_TITLE')}</h2>
              <ul className="premium-list">
                {BOOK_FACTS.map((fact) => (
                  <li key={fact}>
                    <span className="tick" aria-hidden="true">✓</span> {t(fact)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>{t('BOOKS_WHICH_TITLE')}</h2>
              <p>{withBold(t('BOOKS_WHICH_TEXT'))}</p>
              <p className="books-author">{t('BOOKS_BY', { author: BOOK_AUTHOR })}</p>
            </div>
          </div>
        ) : (
          <p className="books-more">
            <Link to="/books">{t('BOOKS_MORE')}</Link>
          </p>
        )}
      </div>
    </section>
  );
};

export default Books;
