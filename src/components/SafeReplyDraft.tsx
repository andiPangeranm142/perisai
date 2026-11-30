import { useEffect, useRef, useState } from 'react';
import type { Lang, RouteInfo, TriageResult } from '../lib/types';
import { runSafeReply } from '../lib/hybrid';
import { t } from '../lib/i18n';
import './SafeReplyDraft.css';

export interface SafeReplyDraftProps {
  lang: Lang;
  message: string;
  triage: TriageResult;
  /** Reports the route the draft actually ran on (for the privacy meter). */
  onRouteChange?: (route: RouteInfo | null) => void;
}

type DraftStatus = 'idle' | 'loading' | 'done' | 'error';

export default function SafeReplyDraft({
  lang,
  message,
  triage,
  onRouteChange,
}: SafeReplyDraftProps) {
  const [status, setStatus] = useState<DraftStatus>('idle');
  const [reply, setReply] = useState('');
  const [route, setRoute] = useState<RouteInfo | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDraft = async () => {
    setStatus('loading');
    try {
      const outcome = await runSafeReply(message, triage);
      setReply(outcome.reply);
      setRoute(outcome.route);
      onRouteChange?.(outcome.route);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
    } catch {
      // Clipboard unavailable — still show feedback.
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const badge =
    route?.route === 'on-device'
      ? t(lang, 'reply.badgeDevice')
      : route?.route === 'cloud'
        ? `${t(lang, 'reply.badgeCloud')} · ${route.cloudTokens.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')} tokens`
        : t(lang, 'route.badgeMock');

  return (
    <section className="card safe-reply" aria-label={t(lang, 'reply.title')}>
      <div className="safe-reply-header">
        <h3 className="safe-reply-title">{t(lang, 'reply.title')}</h3>
        {status === 'done' && route && (
          <span
            className={`badge ${route.route === 'on-device' ? 'badge-device' : route.route === 'cloud' ? 'badge-cloud' : 'badge-neutral'}`}
          >
            <span className="dot" aria-hidden="true" />
            {badge}
          </span>
        )}
      </div>
      <p className="safe-reply-desc muted">{t(lang, 'reply.desc')}</p>

      {status === 'idle' && (
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => void handleDraft()}
        >
          {t(lang, 'reply.button')}
        </button>
      )}

      {status === 'loading' && (
        <p className="safe-reply-status" role="status" aria-live="polite">
          <span className="safe-reply-spinner" aria-hidden="true" />
          {t(lang, 'reply.loading')}
        </p>
      )}

      {status === 'error' && (
        <div className="safe-reply-error" role="alert">
          <p className="safe-reply-error-text">{t(lang, 'reply.error')}</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => void handleDraft()}
          >
            {t(lang, 'error.retry')}
          </button>
        </div>
      )}

      {status === 'done' && (
        <div className="safe-reply-result">
          <p className="safe-reply-text">{reply}</p>
          {route?.route === 'on-device' && (
            <p className="safe-reply-note small">{t(lang, 'reply.note')}</p>
          )}
          <div className="safe-reply-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => void handleCopy()}
              aria-live="polite"
            >
              {copied ? t(lang, 'result.copied') : t(lang, 'result.copyReply')}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => void handleDraft()}
            >
              {t(lang, 'reply.button')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
