import { useState } from 'react';
import { Reveal, StoreBadges } from '../../siteHelpers';
import { SUPPORT_URL } from '../../siteData';

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/thriillapp?igsh=dWlmbWR5NWhyYnhq' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61558666558135' },
  { label: 'YouTube', href: 'https://youtube.com/@thriillapp?feature=shared' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@thriill.com?_t=8pkNUYkvnpg&_r=1' },
];

// The address is kept out of the page until someone asks for it (same approach as the
// previous site): it isn't in the HTML, and it's assembled from two pieces here so it
// doesn't appear as one readable string in the code either.
const MAIL_USER = 'feedback';
const MAIL_HOST = 'thriill.com';

const Availability = () => {
  const [showEmail, setShowEmail] = useState(false);
  const address = `${MAIL_USER}@${MAIL_HOST}`;

  return (
    <section className="download-cta" id="download">
      <Reveal className="ts-container final-cta-inner">
        <div className="final-cta-download">
          <h2>Start training your ear today</h2>
          <p>Download Thriill on the App Store or Google Play and become a better musician.</p>
          <StoreBadges />
        </div>

        <div className="final-cta-contact" id="contact">
          <h2>Write to us</h2>
          <p>Questions, feedback, or a bug to report? We read every message.</p>
          {showEmail ? (
            <a className="ts-btn ts-btn-primary" href={`mailto:${address}`}>
              {address}
            </a>
          ) : (
            <button className="ts-btn ts-btn-primary" type="button" onClick={() => setShowEmail(true)}>
              Email
            </button>
          )}

          <div className="socials">
            <p>Follow us</p>
            <ul>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="support-note">
              <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">Support Thriill</a>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Availability;
