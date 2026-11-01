import { useState } from 'react';
import { IOS_URL, ANDROID_URL } from '../../siteData';
import Icon from '../Icon/icon';
import logo from '../../assets/logo.svg';
import './links.scss';

// "Link in bio" page for the social profiles (issue #177). It lives at /links and is
// deliberately not linked from the main site; it is shared on its own.
const LINKS = [
  { label: 'Website', href: 'https://thriill.com', icon: 'globe' },
  { label: 'App Store', href: IOS_URL, icon: 'apple' },
  { label: 'Google Play', href: ANDROID_URL, icon: 'googlePlay' },
  { label: 'YouTube', href: 'https://youtube.com/@thriillapp?feature=shared', icon: 'youtube' },
  { label: 'Instagram', href: 'https://www.instagram.com/thriillapp?igsh=dWlmbWR5NWhyYnhq', icon: 'instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@thriill.com?_t=8pkNUYkvnpg&_r=1', icon: 'tiktok' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61558666558135', icon: 'facebook' },
  { label: 'Support us, if you like', eyebrow: 'Ko-fi', href: 'https://ko-fi.com/thriill', icon: 'kofi', kind: 'support' },
];

const Links = () => {
  const [copied, setCopied] = useState(false);

  const share = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: 'Thriill! Train Your Ear', url }).catch(() => {});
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
            <span className="links-tagline">Train your ear</span>
          </span>
        </a>
        <button className="links-share" type="button" onClick={share}>
          <span className="links-share-ring"><Icon name="share" /></span>
          <span className="links-share-label">{copied ? 'Copied' : 'Share'}</span>
        </button>
      </header>

      <p className="links-intro">
        The app, the socials and what's coming next, all in one place.
      </p>

      <ul className="links-list">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              className={`links-card${link.kind ? ` is-${link.kind}` : ''}`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="links-badge"><Icon name={link.icon} /></span>
              <span className="links-body">
                {link.eyebrow && <span className="links-eyebrow">{link.eyebrow}</span>}
                <span className="links-title">{link.label}</span>
              </span>
              <span className="links-chev" aria-hidden="true">›</span>
            </a>
          </li>
        ))}
        <li>
          <div className="links-card is-soon" aria-label="The Theory Book, coming soon on Amazon">
            <span className="links-badge"><Icon name="book" /></span>
            <span className="links-body">
              <span className="links-eyebrow">Amazon</span>
              <span className="links-title">The Theory Book</span>
            </span>
            <span className="links-soon">Coming soon</span>
          </div>
        </li>
      </ul>

      <p className="links-footer">Thriill! Train Your Ear</p>
    </div>
  );
};

export default Links;
