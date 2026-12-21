import { useState } from 'react';
import { IOS_URL, ANDROID_URL, SUPPORT_URL } from '../../siteData';
import { usePlatform } from '../../siteHelpers';
import Icon from '../Icon/icon';
import { BOOKS, BOOK_TITLE } from '../../books';
import logo from '../../assets/logo.svg';
import './links.scss';
import { LanguagePicker, useI18n } from '../../i18n/i18n';

// "Link in bio" page for the Instagram and TikTok profiles (issue #177). It lives at
// /links and is deliberately not linked from the main site; it is shared on its own.
// Visitors arrive on a phone, mostly from Instagram or TikTok, so the visitor's own
// app store comes first. Links open in a new tab, so this page stays open behind them.
// `labelKey` / `eyebrowKey` are translated; a plain `label` (a brand name) is not.
const APP_STORE = { label: 'App Store', eyebrowKey: 'GET_THE_APP', href: IOS_URL, icon: 'apple' };
const GOOGLE_PLAY = { label: 'Google Play', eyebrowKey: 'GET_THE_APP', href: ANDROID_URL, icon: 'googlePlay' };

const OTHER_LINKS = [
  { label: 'YouTube', href: 'https://youtube.com/@thriillapp?feature=shared', icon: 'youtube' },
  { label: 'Instagram', href: 'https://www.instagram.com/thriillapp?igsh=dWlmbWR5NWhyYnhq', icon: 'instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@thriill.com?_t=8pkNUYkvnpg&_r=1', icon: 'tiktok' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61558666558135', icon: 'facebook' },
  { labelKey: 'LINKS_WEBSITE', href: 'https://thriill.com', icon: 'thriill' },
  { labelKey: 'LINKS_SUPPORT', eyebrowKey: 'LINKS_SUPPORT_EYEBROW', href: SUPPORT_URL, icon: 'kofi', kind: 'support' },
];

const Links = () => {
  const platform = usePlatform();
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();
  const stores = platform === 'android' ? [GOOGLE_PLAY, APP_STORE] : [APP_STORE, GOOGLE_PLAY];

  const card = (link) => (
    <li key={link.href}>
      <a
        className={`links-card${link.kind ? ` is-${link.kind}` : ''}`}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className={`links-badge is-${link.icon}`}>
          {link.icon === 'thriill' ? <img src={logo} alt="" width="38" height="38" /> : <Icon name={link.icon} />}
        </span>
        <span className="links-body">
          {(link.eyebrowKey ? t(link.eyebrowKey) : link.eyebrow) && (
            <span className="links-eyebrow">{link.eyebrowKey ? t(link.eyebrowKey) : link.eyebrow}</span>
          )}
          <span className="links-title">{link.labelKey ? t(link.labelKey) : link.label}</span>
        </span>
        <span className="links-chev" aria-hidden="true">›</span>
      </a>
    </li>
  );

  const share = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: t('HERO_TITLE'), url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }).catch(() => {});
    }
  };

  return (
    <div className="links-page">
      <header className="links-header">
        <a className="links-brand" href="https://thriill.com">
          <img src={logo} alt="" width="44" height="44" />
          <span>
            <span className="links-name">Thriill</span>
            <span className="links-tagline">{t('LINKS_TAGLINE')}</span>
          </span>
        </a>
        <button className="links-share" type="button" onClick={share}>
          <span className="links-share-ring"><Icon name="share" /></span>
          <span className="links-share-label">{copied ? t('LINKS_COPIED') : t('LINKS_SHARE')}</span>
        </button>
      </header>


      <ul className="links-list">
        {stores.map(card)}
        <li>
          <div className="links-card is-book">
            <div className="links-book-row">
              <span className="links-badge"><Icon name="book" /></span>
              <span className="links-body">
                <span className="links-eyebrow">{t('LINKS_BOOK_EYEBROW')}</span>
                <span className="links-title">{BOOK_TITLE}</span>
              </span>
            </div>
            {/* The short links send each visitor to their own Amazon store. */}
            <div className="links-book-editions">
              {BOOKS.map((book) => (
                <a key={book.id} className="links-book-btn" href={`/books/get/${book.id}`} target="_blank" rel="noopener noreferrer">
                  {t(`BOOK_EDITION_${book.id.toUpperCase()}`)}
                </a>
              ))}
            </div>
          </div>
        </li>
        {OTHER_LINKS.map(card)}
      </ul>

      <div className="links-lang">
        <LanguagePicker id="links-language" />
      </div>

      <p className="links-footer">{t('HERO_TITLE')}</p>
    </div>
  );
};

export default Links;
