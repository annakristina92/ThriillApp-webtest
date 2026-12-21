import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../../siteData';
import { goHome, storeHref, usePlatform } from '../../siteHelpers';
import logo from '../../assets/logo.svg';
import { LanguagePicker, useI18n } from '../../i18n/i18n';

// `home` is true on the home page (links scroll within the page). On other pages
// (e.g. the privacy policy) the links take the visitor back to the same section
// of the home page instead.
const Header = ({ home = true }) => {
  const [open, setOpen] = useState(false);
  const platform = usePlatform();
  const { lang, t } = useI18n();
  const innerRef = useRef(null);
  // How much room the menu gets, measured rather than guessed so it works for every
  // language: 'full' as designed; 'tight' with smaller gaps and type when the words
  // don't fit (a narrower laptop, or longer words); 'compact' when even that is too
  // wide, so the ☰ menu takes over as on a phone.
  const [fit, setFit] = useState('full');
  const [measure, setMeasure] = useState(0);

  useLayoutEffect(() => {
    if (fit === 'compact') return;
    const inner = innerRef.current;
    if (inner && inner.scrollWidth > inner.clientWidth + 1) setFit(fit === 'full' ? 'tight' : 'compact');
  }, [fit, measure, lang]);

  useEffect(() => {
    // Re-check from the full menu whenever the window size or the language changes.
    const recheck = () => {
      setFit('full');
      setMeasure((n) => n + 1);
    };
    window.addEventListener('resize', recheck);
    recheck();
    return () => window.removeEventListener('resize', recheck);
  }, [lang]);

  const closeMenu = () => setOpen(false);

  const renderNavLink = (item) => {
    if (home) {
      return (
        <a
          href={item.href}
          onClick={(e) => {
            closeMenu();
            if (item.home) goHome(e);
          }}
        >
          {t(item.labelKey)}
        </a>
      );
    }
    return (
      <Link to={item.home ? '/' : { pathname: '/', hash: item.href }} onClick={closeMenu}>
        {t(item.labelKey)}
      </Link>
    );
  };

  const ctaClass = 'ts-btn ts-btn-primary ts-btn-small header-cta';
  // On a phone the button goes straight to the visitor's store; otherwise it goes to
  // the download section of the home page.
  const cta =
    !home && platform === 'desktop' ? (
      <Link className={ctaClass} to={{ pathname: '/', hash: '#download' }}>
        {t('GET_THE_APP')}
      </Link>
    ) : (
      <a className={ctaClass} href={storeHref(platform)}>
        {t('GET_THE_APP')}
      </a>
    );

  return (
    <header className={`site-header${fit === 'full' ? '' : ` is-${fit}`}`} id="top">
      <div className="ts-container header-inner" ref={innerRef}>
        <span className="brand">
          <img src={logo} alt="" width="28" height="28" />
          <span>Thriill</span>
        </span>

        <nav className={`main-nav${open ? ' open' : ''}`} id="main-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>{renderNavLink(item)}</li>
            ))}
          </ul>
        </nav>

        {cta}

        <LanguagePicker className="header-lang" id="header-language" />

        <button
          className="nav-toggle"
          id="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={t('NAV_TOGGLE')}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Header;
