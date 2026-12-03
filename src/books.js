// The Back to Basics workbook (two editions) and the smart Amazon link.
//
// LAUNCH DAY: once both paperbacks are live on Amazon, check that each `asin` below
// opens the right book on amazon.com (KDP gives a paperback with its own ISBN the
// ISBN-10 as its ASIN, in every Amazon store), then set BOOKS_ON_AMAZON to true.
// That swaps the waitlist for the "Buy on Amazon" buttons everywhere on the site.
export const BOOKS_ON_AMAZON = true;

export const BOOKS = [
  {
    id: 'abc',
    edition: 'ABC edition',
    noteNames: 'A B C D E F G',
    accent: '#e8a33b', // the edition colour on the cover
    cover: '/books/back-to-basics-abc.jpg',
    sample: '/books/back-to-basics-abc-sample.pdf',
    isbn: '978-2-9702175-2-7',
    asin: '297021752X',
  },
  {
    id: 'doremi',
    edition: 'Do Re Mi edition',
    noteNames: 'Do Re Mi Fa Sol La Si',
    accent: '#4cb782',
    cover: '/books/back-to-basics-doremi.jpg',
    sample: '/books/back-to-basics-doremi-sample.pdf',
    isbn: '978-2-9702175-3-4',
    asin: '2970217538',
  },
];

export const BOOK_TITLE = 'Back to Basics';
export const BOOK_SUBTITLE = 'Music Theory Workbook';
export const BOOK_AUTHOR = 'Kristina Annamukhamedova';
export const BOOK_FACTS = [
  'Note names, accidentals & clefs',
  '17 drills and a game: 700+ practice questions',
  'Answers to every drill at the back',
  '64 pages, paperback',
];

// Amazon stores that sell KDP paperbacks, with the countries each one serves best.
// A country not listed falls back to amazon.com.
export const AMAZON_STORES = [
  { domain: 'amazon.com', label: 'United States', countries: ['US'] },
  { domain: 'amazon.ca', label: 'Canada', countries: ['CA'] },
  { domain: 'amazon.co.uk', label: 'United Kingdom', countries: ['GB', 'IE'] },
  // amazon.de also ships across the rest of Europe, so European countries without
  // their own store go there.
  { domain: 'amazon.de', label: 'Germany', countries: ['DE', 'AT', 'CH', 'LI', 'LU', 'DK', 'NO', 'FI', 'CZ', 'SK', 'HU', 'SI', 'HR', 'LT', 'LV', 'EE', 'GR', 'RO', 'BG', 'CY'] },
  { domain: 'amazon.fr', label: 'France', countries: ['FR', 'BE', 'MC'] },
  { domain: 'amazon.es', label: 'Spain', countries: ['ES', 'PT', 'AD'] },
  { domain: 'amazon.it', label: 'Italy', countries: ['IT', 'SM', 'VA', 'MT'] },
  { domain: 'amazon.nl', label: 'Netherlands', countries: ['NL'] },
  { domain: 'amazon.pl', label: 'Poland', countries: ['PL'] },
  { domain: 'amazon.se', label: 'Sweden', countries: ['SE'] },
  { domain: 'amazon.co.jp', label: 'Japan', countries: ['JP'] },
  { domain: 'amazon.com.au', label: 'Australia', countries: ['AU', 'NZ'] },
];

// Time zones of the countries above. The visitor's time zone is the most reliable
// country hint a page has without asking an outside service for their location.
const TIMEZONE_COUNTRY = {
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA', 'America/Winnipeg': 'CA',
  'America/Halifax': 'CA', 'America/St_Johns': 'CA', 'America/Regina': 'CA', 'America/Montreal': 'CA',
  'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Berlin': 'DE', 'Europe/Vienna': 'AT',
  'Europe/Zurich': 'CH', 'Europe/Vaduz': 'LI', 'Europe/Luxembourg': 'LU', 'Europe/Copenhagen': 'DK',
  'Europe/Oslo': 'NO', 'Europe/Helsinki': 'FI', 'Europe/Prague': 'CZ', 'Europe/Bratislava': 'SK',
  'Europe/Budapest': 'HU', 'Europe/Ljubljana': 'SI', 'Europe/Zagreb': 'HR', 'Europe/Paris': 'FR',
  'Europe/Vilnius': 'LT', 'Europe/Riga': 'LV', 'Europe/Tallinn': 'EE', 'Europe/Athens': 'GR',
  'Europe/Bucharest': 'RO', 'Europe/Sofia': 'BG', 'Asia/Nicosia': 'CY',
  'Europe/Brussels': 'BE', 'Europe/Monaco': 'MC', 'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES',
  'Europe/Lisbon': 'PT', 'Europe/Andorra': 'AD', 'Europe/Rome': 'IT', 'Europe/Malta': 'MT',
  'Europe/Amsterdam': 'NL', 'Europe/Warsaw': 'PL', 'Europe/Stockholm': 'SE', 'Asia/Tokyo': 'JP',
  'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU', 'Australia/Perth': 'AU',
  'Australia/Adelaide': 'AU', 'Australia/Hobart': 'AU', 'Australia/Darwin': 'AU', 'Pacific/Auckland': 'NZ',
};

// Belgium and Switzerland are split by language: Dutch-speaking Belgians shop on
// amazon.nl, French-speaking Swiss on amazon.fr, Italian-speaking Swiss on amazon.it.
function refineByLanguage(country, language) {
  const lang = (language || '').slice(0, 2).toLowerCase();
  if (country === 'BE' && lang === 'nl') return 'NL';
  if (country === 'CH' && lang === 'fr') return 'FR';
  if (country === 'CH' && lang === 'it') return 'IT';
  return country;
}

export function detectCountry() {
  const language = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  let country = null;
  try {
    country = TIMEZONE_COUNTRY[Intl.DateTimeFormat().resolvedOptions().timeZone] || null;
  } catch {
    country = null;
  }
  // No match by time zone (e.g. one of the many US zones): use the region in the
  // browser language, such as en-GB or fr-CA.
  if (!country) {
    const region = language.split('-')[1];
    country = region ? region.toUpperCase() : null;
  }
  return refineByLanguage(country, language);
}

export function storeForCountry(country) {
  return AMAZON_STORES.find((s) => s.countries.includes(country)) || AMAZON_STORES[0];
}

export function amazonUrl(domain, asin) {
  return `https://www.${domain}/dp/${asin}`;
}

// The one place that picks the visitor's Amazon store. The Buy buttons on the home page
// and /books, and the short /books/get/<edition> links, all use it, so every link sends
// the same visitor to the same store. Anything unexpected falls back to amazon.com.
export function visitorStore() {
  try {
    return storeForCountry(detectCountry());
  } catch {
    return AMAZON_STORES[0];
  }
}

export function findBook(id) {
  return BOOKS.find((book) => book.id === String(id || '').toLowerCase()) || null;
}

// The Amazon page of one book in the given store (the visitor's own by default).
export function bookAmazonUrl(book, store = visitorStore()) {
  return amazonUrl(store.domain, book.asin);
}
