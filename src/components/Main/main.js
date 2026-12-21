import { useEffect, useRef, useState } from 'react';
import { HERO_EMBED } from '../../siteData';
import { StoreBadges } from '../../siteHelpers';
import Icon from '../Icon/icon';
import heroVideo from '../../assets/piano-hands-bg.mp4';
import { useI18n } from '../../i18n/i18n';

// The promo video in each language, served from public/videos as promo-<lang>.mp4
// (exact copies of "Thriill Train Your Ear - <Language>.mp4"; the English one is the
// file of the YouTube short Tf2FhaH9suA), with a still frame promo-<lang>.jpg shown
// while it loads. If a file can't be loaded, the English YouTube short plays instead.
const PROMO_LANGUAGES = ['en', 'lt', 'fr', 'es', 'it', 'pt', 'de', 'el', 'ko', 'ja'];

// The hero: real background video, then the phone-frame with the actual app-in-action
// video inside (starts muted for autoplay, with an unmute toggle). Both load eagerly,
// not lazily — unlike the Repertoire section's embed, this one is already on screen the
// moment the page loads, so deferring it would only add delay with no benefit.
const Main = () => {
  const videoRef = useRef(null);
  const embedRef = useRef(null);
  const promoRef = useRef(null);
  const [unmuted, setUnmuted] = useState(false);
  const [promoFailed, setPromoFailed] = useState(false);
  const { lang, t } = useI18n();
  const promo = PROMO_LANGUAGES.includes(lang) && !promoFailed ? `/videos/promo-${lang}` : null;

  // A new language starts its own video muted again, like the page does on load.
  useEffect(() => {
    setUnmuted(false);
    setPromoFailed(false);
  }, [lang]);

  // Same autoplay care as the background video: muted set on the element itself.
  useEffect(() => {
    const video = promoRef.current;
    if (!video) return;
    video.muted = true;
    const playing = video.play();
    if (playing && playing.catch) playing.catch(() => {});
  }, [promo]);

  // React doesn't reliably reflect the `muted` prop as an attribute, and browsers
  // only autoplay muted video, so set it on the element and start playback directly.
  // A single attempt on mount isn't reliable everywhere — the video may not have
  // enough data yet, or something pauses it before the user ever sees it move — so
  // this retries once more data is ready and resumes if it ever stops on its own.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    const tryPlay = () => {
      const playing = video.play();
      if (playing && playing.catch) playing.catch(() => {});
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('pause', tryPlay);

    return () => {
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('pause', tryPlay);
    };
  }, []);

  const toggleSound = () => {
    const next = !unmuted;
    setUnmuted(next);
    const video = promoRef.current;
    if (video) {
      video.muted = !next;
      if (next) {
        const playing = video.play();
        if (playing && playing.catch) playing.catch(() => {});
      }
      return;
    }
    const frame = embedRef.current;
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: next ? 'unMute' : 'mute', args: [] }),
        '*',
      );
    }
  };

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className="hero-video-bg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="ts-container hero-inner">
        <div className="hero-copy">
          <h1>{t('HERO_TITLE')}</h1>
          <p className="hero-sub">{t('HERO_SUB')}</p>
          <StoreBadges />
          <p className="hero-note">{t('HERO_NOTE')}</p>
        </div>
        <div className="hero-visual">
          <div className="phone-frame">
            <div className="phone-screen">
              {promo ? (
                // If the file can't be loaded, fall back to the English YouTube short.
                <video
                  key={promo}
                  ref={promoRef}
                  id="hero-video"
                  className="phone-video"
                  src={`${promo}.mp4`}
                  poster={`${promo}.jpg`}
                  title={t('HERO_VIDEO_TITLE')}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onError={() => setPromoFailed(true)}
                />
              ) : (
                <iframe
                  ref={embedRef}
                  id="hero-video"
                  src={HERO_EMBED}
                  title={t('HERO_VIDEO_TITLE')}
                  frameBorder="0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              )}
              <div className="phone-click-shield" />
            </div>
            <button
              className={`unmute-btn${unmuted ? ' is-unmuted' : ''}`}
              id="unmute-btn"
              type="button"
              aria-pressed={unmuted}
              aria-label={unmuted ? t('MUTE_VIDEO') : t('UNMUTE_VIDEO')}
              onClick={toggleSound}
            >
              <Icon name="muted" className="icon-muted" />
              <Icon name="unmuted" className="icon-unmuted" />
              <span className="unmute-label" id="unmute-label">
                {unmuted ? t('MUTE') : t('UNMUTE')}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
