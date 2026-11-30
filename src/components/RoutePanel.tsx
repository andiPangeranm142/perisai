import type { Lang, RouteInfo } from '../lib/types';
import { t } from '../lib/i18n';
import './RoutePanel.css';

export interface RoutePanelProps {
  lang: Lang;
  route: RouteInfo;
  heading?: string;
}

function ShieldNodeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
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

function CloudNodeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.5 19a4.5 4.5 0 0 0 .4-8.98 6 6 0 0 0-11.7 1.6A4 4 0 0 0 7 19h10.5Z" />
    </svg>
  );
}

export default function RoutePanel({ lang, route, heading }: RoutePanelProps) {
  const deviceRan = route.route === 'on-device';
  const cloudRan = route.route === 'cloud';
  const isMock = route.route === 'mock';

  return (
    <section className="card route-panel" aria-label={heading ?? t(lang, 'route.title')}>
      <h3 className="route-title">{heading ?? t(lang, 'route.title')}</h3>

      {/* Route timeline: on-device -> cloud, active path highlighted. */}
      <div className="route-timeline" aria-hidden="false">
        <div
          className={`route-node route-node--device${deviceRan ? ' is-active' : ''}${isMock ? ' is-mock' : ''}`}
        >
          <span className="route-node-icon">
            <ShieldNodeIcon />
          </span>
          <span className="route-node-name">{t(lang, 'route.badgeDevice')}</span>
          <span className="route-node-state">
            {deviceRan ? t(lang, 'route.nodeRan') : t(lang, 'route.nodeNotUsed')}
          </span>
        </div>
        <div className={`route-connector${cloudRan ? ' is-lit' : ''}`}>
          <span className="route-connector-arrow" aria-hidden="true">
            →
          </span>
        </div>
        <div
          className={`route-node route-node--cloud${cloudRan ? ' is-active' : ''}${isMock ? ' is-mock' : ''}`}
        >
          <span className="route-node-icon">
            <CloudNodeIcon />
          </span>
          <span className="route-node-name">{t(lang, 'route.badgeCloud')}</span>
          <span className="route-node-state">
            {cloudRan ? t(lang, 'route.nodeRan') : t(lang, 'route.nodeNotUsed')}
          </span>
        </div>
      </div>

      <dl className="route-stats">
        <div className="route-stat">
          <dt>{t(lang, 'route.engine')}</dt>
          <dd>{route.engine}</dd>
        </div>
        <div className="route-stat">
          <dt>{t(lang, 'route.latency')}</dt>
          <dd>
            {route.latencyMs.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}{' '}
            ms
          </dd>
        </div>
        <div className="route-stat">
          <dt>{t(lang, 'route.cloudTokens')}</dt>
          <dd>
            {route.cloudTokens > 0
              ? route.cloudTokens.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')
              : '0'}
          </dd>
        </div>
      </dl>

      {route.fallbackReasonKey && (
        <p className="route-fallback small">
          <strong>{t(lang, 'route.fallbackLabel')}</strong>{' '}
          {t(lang, route.fallbackReasonKey)}
        </p>
      )}

      {route.offline && (
        <p className="route-note route-note-offline small">
          {t(lang, 'route.offline')}
        </p>
      )}

      {isMock && (
        <p className="route-note small">{t(lang, 'route.mockNote')}</p>
      )}

      {deviceRan && (
        <p className="route-privacy small">
          <span className="dot" aria-hidden="true" />
          {t(lang, 'route.privateNote')}
        </p>
      )}
      {cloudRan && (
        <p className="route-privacy small">
          <span className="dot" aria-hidden="true" />
          {t(lang, 'route.cloudNote')}
        </p>
      )}
    </section>
  );
}
