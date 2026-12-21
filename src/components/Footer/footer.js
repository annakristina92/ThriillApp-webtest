import { Link } from 'react-router-dom';
import { goHome } from '../../siteHelpers';
import { SUPPORT_URL } from '../../siteData';
import logo from '../../assets/logo.svg';
import { useI18n } from '../../i18n/i18n';

// `home` is true on the home page (links scroll within the page). On other pages the
// links take the visitor back to the same section of the home page.
const Footer = ({ home = true }) => {
  const { t } = useI18n();
  const link = (href, children) =>
    home ? (
      <a href={href}>{children}</a>
    ) : (
      <Link to={{ pathname: '/', hash: href }}>{children}</Link>
    );

  return (
    <footer className="site-footer">
      <div className="ts-container footer-inner">
        {home ? (
          <a className="brand" href="#top" onClick={goHome}>
            <img src={logo} alt="" width="22" height="22" />
            <span>Thriill</span>
          </a>
        ) : (
          <Link className="brand" to="/">
            <img src={logo} alt="" width="22" height="22" />
            <span>Thriill</span>
          </Link>
        )}
        <nav aria-label="Footer">
          {home ? (
            <a href="#top" onClick={goHome}>{t('NAV_HOME')}</a>
          ) : (
            <Link to="/">{t('NAV_HOME')}</Link>
          )}
          {link('#teaser', <><span className="hide-mobile">{t('NAV_TRY')}</span><span className="show-mobile">{t('NAV_TRY_SHORT')}</span></>)}
          {link('#features', t('NAV_FEATURES'))}
          {link('#repertoire', t('NAV_REPERTOIRE'))}
          {link('#premium', t('NAV_PREMIUM'))}
          <Link to="/books">{t('NAV_BOOKS')}</Link>
          <Link to="/privacy-policy"><span className="hide-mobile">{t('NAV_PRIVACY')}</span><span className="show-mobile">{t('NAV_PRIVACY_SHORT')}</span></Link>
          <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">{t('NAV_SUPPORT')}</a>
        </nav>
        <p className="copyright">{t('FOOTER_RIGHTS', { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
};

export default Footer;
