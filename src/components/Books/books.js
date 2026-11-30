import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../siteHelpers';
import {
  AMAZON_STORES,
  BOOK_AUTHOR,
  BOOK_FACTS,
  BOOK_SUBTITLE,
  BOOK_TITLE,
  BOOKS,
  BOOKS_ON_AMAZON,
  amazonUrl,
  detectCountry,
  storeForCountry,
} from '../../books';
import { useBookWaitlist, WaitlistForm } from '../BookWaitlist/bookWaitlist';
import './books.scss';

const BookCard = ({ book, store }) => (
  <article className="book-card" style={{ '--edition': book.accent }}>
    <a className="book-cover" href={book.sample} target="_blank" rel="noopener noreferrer">
      <img
        src={book.cover}
        alt={`${BOOK_TITLE}, ${BOOK_SUBTITLE}: ${book.edition} cover`}
        width="695"
        height="900"
        loading="lazy"
      />
    </a>
    <div className="book-body">
      <span className="book-edition">{book.edition}</span>
      <h3>
        {BOOK_TITLE}
        <span>{BOOK_SUBTITLE}</span>
      </h3>
      <p className="book-notes">Note names: {book.noteNames}</p>
      <div className="book-actions">
        <a className="ts-btn ts-btn-small book-sample" href={book.sample} target="_blank" rel="noopener noreferrer">
          Look inside
        </a>
        {BOOKS_ON_AMAZON && (
          <a
            className="ts-btn ts-btn-primary ts-btn-small"
            href={amazonUrl(store.domain, book.asin)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy on {store.domain}
          </a>
        )}
      </div>
    </div>
  </article>
);

// Waitlist until the books are on Amazon; afterwards a small store picker, in case the
// visitor's country was guessed wrong (a VPN, or living abroad).
const BooksFooter = ({ store, setStore }) => {
  const waitlist = useBookWaitlist();
  if (BOOKS_ON_AMAZON) {
    return (
      <p className="books-store">
        <label htmlFor="books-store">Amazon store:</label>{' '}
        <select
          id="books-store"
          value={store.domain}
          onChange={(e) => setStore(AMAZON_STORES.find((s) => s.domain === e.target.value))}
        >
          {AMAZON_STORES.map((s) => (
            <option key={s.domain} value={s.domain}>
              {s.domain} ({s.label})
            </option>
          ))}
        </select>
      </p>
    );
  }
  if (!waitlist.enabled) return null;
  return (
    <div className="books-waitlist">
      <span className="books-soon">Coming soon on Amazon</span>
      {waitlist.status === 'done' ? (
        <p className="waitlist-done" role="status">
          You're on the list! Check your inbox to confirm.
        </p>
      ) : (
        <WaitlistForm waitlist={waitlist} id="books-waitlist-email" label="Get an email when the books are out." />
      )}
    </div>
  );
};

// `full` is the /books page: the same cards with more about the workbook. Without it,
// the compact section on the home page.
const Books = ({ full = false }) => {
  const [store, setStore] = useState(() => storeForCountry(detectCountry()));
  const Heading = full ? 'h1' : 'h2';

  return (
    <section className={`books${full ? ' books-full' : ''}`} id="books">
      <div className="ts-container">
        <Reveal as={Heading}>Back to Basics, on paper</Reveal>
        <Reveal as="p" className="books-sub">
          The first lesson of Thriill as a printed workbook: note names, accidentals and clefs,
          with 700+ questions to write in and answers at the back. In two editions, depending on
          how you name your notes.
        </Reveal>

        <Reveal className="books-grid">
          {BOOKS.map((book) => (
            <BookCard key={book.id} book={book} store={store} />
          ))}
        </Reveal>

        <BooksFooter store={store} setStore={setStore} />

        {full ? (
          <div className="books-details">
            <div>
              <h2>What's inside</h2>
              <ul className="premium-list">
                {BOOK_FACTS.map((fact) => (
                  <li key={fact}>
                    <span className="tick" aria-hidden="true">✓</span> {fact}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Which edition?</h2>
              <p>
                Both books are the same workbook. Only the note names differ: pick the
                <strong> ABC edition</strong> if you say C D E, or the <strong>Do Re Mi edition</strong> if
                you say Do Re Mi.
              </p>
              <p className="books-author">By {BOOK_AUTHOR}</p>
            </div>
          </div>
        ) : (
          <p className="books-more">
            <Link to="/books">More about the books →</Link>
          </p>
        )}
      </div>
    </section>
  );
};

export default Books;
