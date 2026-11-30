import type { Lang, RouteInfo } from '../lib/types';
import { t } from '../lib/i18n';
import './PrivacyMeter.css';

export interface PrivacyMeterProps {
  lang: Lang;
  triageRoute: RouteInfo;
  deepRoute?: RouteInfo | null;
  replyRoute?: RouteInfo | null;
}

function ShieldCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5 20 6v6c0 4.8-3.2 8.4-8 9.5C7.2 20.4 4 16.8 4 12V6l8-3.5Z" />
      <path d="m8.8 11.8 2.3 2.3 4.1-4.3" />
    </svg>
  );
}

export default function PrivacyMeter({
  lang,
  triageRoute,
  deepRoute,
  replyRoute,
}: PrivacyMeterProps) {
  const steps = [triageRoute, deepRoute, replyRoute].filter(
    (r): r is RouteInfo => r !== null && r !== undefined,
  );
  const cloudSteps = steps.filter((r) => r.route === 'cloud');
  const cloudTokens = steps.reduce((sum, r) => sum + (r.cloudTokens ?? 0), 0);
  const fullyPrivate = cloudSteps.length === 0;

  return (
    <section
      className={`card privacy-meter${fullyPrivate ? ' privacy-meter--private' : ''}`}
      aria-label={t(lang, 'privacy.title')}
    >
      <div className="privacy-meter-header">
        <span className="privacy-meter-icon">
          <ShieldCheckIcon />
        </span>
        <h3 className="privacy-meter-title">{t(lang, 'privacy.title')}</h3>
        <span
          className={`badge ${fullyPrivate ? 'badge-safe' : 'badge-med'} privacy-meter-verdict`}
        >
          {fullyPrivate
            ? t(lang, 'privacy.verdictPrivate')
            : t(lang, 'privacy.verdictCloud')}
        </span>
      </div>

      <dl className="privacy-meter-stats">
        <div className="privacy-meter-stat">
          <dt>{t(lang, 'privacy.cloudTokens')}</dt>
          <dd
            className={
              cloudTokens === 0
                ? 'privacy-meter-stat--zero'
                : 'privacy-meter-stat--used'
            }
          >
            {cloudTokens.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}
          </dd>
        </div>
        <div className="privacy-meter-stat">
          <dt>{t(lang, 'privacy.messagesSent')}</dt>
          <dd
            className={
              cloudSteps.length === 0
                ? 'privacy-meter-stat--zero'
                : 'privacy-meter-stat--used'
            }
          >
            {cloudSteps.length}
          </dd>
        </div>
        <div className="privacy-meter-stat">
          <dt>{t(lang, 'privacy.dataLeft')}</dt>
          <dd className="privacy-meter-data">
            {fullyPrivate
              ? t(lang, 'privacy.dataNone')
              : t(lang, 'privacy.dataMessage')}
          </dd>
        </div>
      </dl>
    </section>
  );
}
