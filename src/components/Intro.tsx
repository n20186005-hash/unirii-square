import { useTranslations, useMessages, useLocale } from 'next-intl';

import { localePath } from '@/lib/paths';
import type { Locale } from '@/i18n/routing';

export default function Intro() {
  const locale = useLocale() as Locale;
  const t = useTranslations('intro');
  const tOff = useTranslations('officialManagement');
  const messages = useMessages() as any;
  const items: string[] = messages?.intro?.visitGuide?.items || [];
  const alsoKnownAsItems: string[] = messages?.intro?.alsoKnownAs?.items || [];

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <p
          className="text-lg leading-relaxed mb-12"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('description')}{' '}
          <a className="underline" href="#walk">{tOff('walk')}</a> ·{' '}
          <a className="underline" href={localePath(locale, '/nearby')}>{tOff('near')}</a>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('visitGuide.title')}
            </h3>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('alsoKnownAs.title')}
            </h3>
            <ul className="space-y-3">
              {alsoKnownAsItems.map((keyword, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{keyword}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-xl border border-[var(--accent)]" style={{ background: 'var(--bg-tertiary)' }}>
          <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {tOff('title')}
          </h2>
          <div className="text-base leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
            {tOff('text')}{' '}
            <a className="underline" href="https://primariaclujnapoca.ro/cetateni/live-webcam/">{tOff('camera')}</a>
          </div>
          <div className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {tOff('sources')} ·{' '}
            <a className="underline" href="https://visitcluj.ro/tourist_spot/ansamblul-monumental-matia-corvin/">{tOff('monument')}</a> ·{' '}
            <a className="underline" href="https://visitcluj.ro/tourist_spot/ruinele-de-constructii-romane/">{tOff('ruins')}</a> ·{' '}
            <a className="underline" href="https://visitcluj.ro/tourist_spot/palatul-banffy/">{tOff('palace')}</a> ·{' '}
            <a className="underline" href="https://www.airportcluj.ro/transport-si-acces/transport-public/">{tOff('bus')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
