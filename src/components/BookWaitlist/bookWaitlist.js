import { useState } from 'react';
import { BOOK_WAITLIST_URL } from '../../siteData';
import { useI18n } from '../../i18n/i18n';

// The book waitlist (shown while BOOKS_ON_AMAZON is false). Sign-ups go to a Brevo
// form (BOOK_WAITLIST_URL), using the field names from Brevo's own embed code. Brevo's
// form endpoint does not allow reading its reply from another site, so the request is
// sent "no-cors" and a request that reaches Brevo counts as success.
export function useBookWaitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const enabled = Boolean(BOOK_WAITLIST_URL);

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData();
    data.append('EMAIL', email.trim());
    data.append('email_address_check', ''); // Brevo's spam trap: must stay empty
    data.append('locale', 'en');
    data.append('html_type', 'simple');
    try {
      await fetch(BOOK_WAITLIST_URL, { method: 'POST', body: data, mode: 'no-cors' });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  return { email, setEmail, status, enabled, submit };
}

// The email field and button of the books section's waitlist.
export function WaitlistForm({ waitlist, id, label }) {
  const { email, setEmail, status, submit } = waitlist;
  const { t } = useI18n();
  return (
    <form className="waitlist-form" onSubmit={submit}>
      <label className="waitlist-label" htmlFor={id}>
        {label}
      </label>
      <div className="waitlist-row">
        <input
          id={id}
          className="waitlist-input"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="waitlist-submit" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t('WAITLIST_SENDING') : t('WAITLIST_NOTIFY')}
        </button>
      </div>
      {status === 'error' && (
        <p className="waitlist-note is-error">{t('WAITLIST_ERROR')}</p>
      )}
    </form>
  );
}
