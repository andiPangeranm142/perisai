import type {
  DeepAnalysisResult,
  Lang,
  RiskLevel,
  RouteInfo,
  TriageResult as TriageResultData,
} from '../lib/types';
import { t } from '../lib/i18n';
import { patternLabel } from '../lib/patterns';
import { PATTERN_STYLE, PatternIcon } from './PatternIcon';
import './TriageResult.css';

export interface TriageResultProps {
  lang: Lang;
  triage: TriageResultData;
  route: RouteInfo;
  deepOffered: boolean;
  deepLoading: boolean;
  onDeepAnalysis: () => void;
  deep: DeepAnalysisResult | null;
  storedWhere: 'firestore' | 'local' | null;
}

const RISK_BADGE: Record<RiskLevel, string> = {
  safe: 'badge-safe',
  low: 'badge-low',
  medium: 'badge-med',
  high: 'badge-high',
};

const RISK_KEY: Record<RiskLevel, string> = {
  safe: 'result.riskSafe',
  low: 'result.riskLow',
  medium: 'result.riskMedium',
  high: 'result.riskHigh',
};

/** Gauge arc color per risk level (vivid, matches the risk badge). */
const RISK_COLOR: Record<RiskLevel, string> = {
  safe: '#10b981',
  low: '#2563eb',
  medium: '#f59e0b',
  high: '#ef4444',
};

function routeBadgeClass(route: RouteInfo['route']): string {
  if (route === 'on-device') return 'badge-device';
  if (route === 'cloud') return 'badge-cloud';
  return 'badge-neutral';
}

function routeBadgeKey(route: RouteInfo['route']): string {
  if (route === 'on-device') return 'route.badgeDevice';
  if (route === 'cloud') return 'route.badgeCloud';
  return 'route.badgeMock';
}

/** Semicircle gauge: arc length for r=78 is PI*78 ≈ 245. */
const GAUGE_ARC = 245;

export default function TriageResult({
  lang,
  triage,
  route,
  deepOffered,
  deepLoading,
  onDeepAnalysis,
  deep,
  storedWhere,
}: TriageResultProps) {
  const confidence = Math.max(0, Math.min(100, Math.round(triage.confidence)));
  const gaugeColor = RISK_COLOR[triage.risk];
  const arcLen = (confidence / 100) * GAUGE_ARC;

  return (
    <section
      className="card triage-result"
      aria-live="polite"
      aria-label={t(lang, 'result.title')}
    >
      <div className="triage-header">
        <span className={`badge ${RISK_BADGE[triage.risk]}`}>
          {t(lang, RISK_KEY[triage.risk])}
        </span>
        <span className={`badge ${routeBadgeClass(route.route)}`}>
          {t(lang, routeBadgeKey(route.route))}
        </span>
      </div>

      <div className="triage-gauge-row">
        <div
          className="triage-gauge"
          role="progressbar"
          aria-valuenow={confidence}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t(lang, 'result.confidence')}
        >
          <svg viewBox="0 0 180 106" className="triage-gauge-svg" aria-hidden="true">
            <path
              d="M 12 96 A 78 78 0 0 1 168 96"
              fill="none"
              stroke="#e3e9ee"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M 12 96 A 78 78 0 0 1 168 96"
              fill="none"
              stroke={gaugeColor}
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={`${arcLen} ${GAUGE_ARC}`}
            />
          </svg>
          <div className="triage-gauge-center">
            <span className="triage-gauge-value">{confidence}%</span>
            <span className="triage-gauge-label">
              {t(lang, 'result.confidence')}
            </span>
          </div>
        </div>
        <div className="triage-verdict">
          <h2 className={`triage-risk-title triage-risk-title--${triage.risk}`}>
            {t(lang, RISK_KEY[triage.risk])}
          </h2>
          <p className="triage-summary">{triage.summary}</p>
        </div>
      </div>

      <h3 className="triage-section-title">{t(lang, 'result.patterns')}</h3>
      {triage.patterns.length === 0 ? (
        <p className="triage-no-patterns muted">
          {t(lang, 'result.noPatterns')}
        </p>
      ) : (
        <ul className="triage-patterns">
          {triage.patterns.map((pattern) => {
            const color = PATTERN_STYLE[pattern.id].color;
            return (
              <li
                key={pattern.id}
                className="triage-pattern"
                style={{ borderLeftColor: color }}
              >
                <span
                  className="triage-pattern-icon"
                  style={{ color, backgroundColor: `${color}1a` }}
                >
                  <PatternIcon id={pattern.id} />
                </span>
                <span className="triage-pattern-body">
                  <span className="triage-pattern-name">
                    {patternLabel(pattern.id, lang)}
                  </span>
                  {pattern.evidence && (
                    <q className="triage-pattern-evidence">
                      {pattern.evidence}
                    </q>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <p className="triage-language small muted">
        {t(lang, 'result.detectedLanguage')}:{' '}
        <strong>
          {triage.language === 'id' ? 'Bahasa Indonesia' : 'English'}
        </strong>
      </p>

      {deepOffered && !deep && (
        <div className="triage-deep-offer">
          <h3 className="triage-deep-offer-title">
            {t(lang, 'result.deepOfferTitle')}
          </h3>
          <p className="triage-deep-offer-desc small muted">
            {t(lang, 'result.deepOfferDesc')}
          </p>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={onDeepAnalysis}
            disabled={deepLoading}
          >
            {deepLoading
              ? t(lang, 'result.deepLoading')
              : t(lang, 'result.deepButton')}
          </button>
        </div>
      )}

      {storedWhere && (
        <p className="triage-saved small muted">
          {t(lang, 'result.saved')} ·{' '}
          {t(
            lang,
            storedWhere === 'firestore'
              ? 'history.storedCloud'
              : 'history.storedLocal',
          )}
        </p>
      )}
    </section>
  );
}
