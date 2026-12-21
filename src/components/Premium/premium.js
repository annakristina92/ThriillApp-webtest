import { Reveal } from '../../siteHelpers';
import bee from '../../assets/lesson3-bee.svg';
import skeleton from '../../assets/lesson4-skeleton.svg';
import moon from '../../assets/lesson5-moon.svg';
import eye from '../../assets/lesson6-eye.svg';
import dove from '../../assets/lesson7-dove.svg';
import { useI18n } from '../../i18n/i18n';

const FLOATING_ICONS = [
  { src: bee, pos: 'pos-1' },
  { src: skeleton, pos: 'pos-2' },
  { src: moon, pos: 'pos-3' },
  { src: eye, pos: 'pos-4' },
  { src: dove, pos: 'pos-5' },
];

const PREMIUM_POINTS = ['PREMIUM_POINT_1', 'PREMIUM_POINT_2', 'PREMIUM_POINT_3', 'PREMIUM_POINT_4'];

const Premium = () => {
  const { t } = useI18n();
  return (
  <section className="premium" id="premium">
    <div className="premium-bg" aria-hidden="true">
      {FLOATING_ICONS.map((icon) => (
        <img key={icon.pos} className={`premium-bg-icon ${icon.pos}`} src={icon.src} alt="" />
      ))}
    </div>
    <div className="ts-container premium-inner">
      <Reveal as="p" className="eyebrow">{t('PREMIUM_EYEBROW')}</Reveal>
      <Reveal as="h2">{t('PREMIUM_TITLE')}</Reveal>
      <Reveal as="p" className="premium-sub">{t('PREMIUM_SUB')}</Reveal>
      <Reveal as="ul" className="premium-list">
        {PREMIUM_POINTS.map((point) => (
          <li key={point}>
            <span className="tick" aria-hidden="true">✓</span> {t(point)}
          </li>
        ))}
      </Reveal>
    </div>
  </section>
  );
};

export default Premium;
