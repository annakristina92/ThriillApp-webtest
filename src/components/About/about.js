import { Reveal } from '../../siteHelpers';
import logoWordmark from '../../assets/logo-wordmark.svg';
import { useI18n } from '../../i18n/i18n';

const FEATURES = [
  { icon: 'icon-quiz', key: 'TESTS' },
  { icon: 'icon-play', key: 'PLAY' },
  { icon: 'icon-video', key: 'VIDEO' },
  { icon: 'icon-read', key: 'READ' },
];

const About = () => {
  const { t } = useI18n();
  return (
  <section className="features" id="features">
    <div className="features-bg" aria-hidden="true">
      <img className="features-bg-logo" src={logoWordmark} alt="" />
    </div>
    <div className="ts-container">
      <Reveal as="h2">{t('FEATURES_TITLE')}</Reveal>
      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <Reveal as="article" className="feature-card" key={feature.key}>
            <span className={`feature-icon ${feature.icon}`} aria-hidden="true" />
            <h3>{t(`FEATURE_${feature.key}_TITLE`)}</h3>
            <p>{t(`FEATURE_${feature.key}_TEXT`)}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
};

export default About;
