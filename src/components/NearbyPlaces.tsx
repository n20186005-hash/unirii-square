import type { Locale } from '@/i18n/routing';
import { places } from '@/content/nearby-content';
import { nearbyLabels } from '@/content/nearby-labels';
import { localePath } from '@/lib/paths';

const featured = ['central-park', 'tailors-tower', 'botanical-garden', 'history-museum', 'orthodox-cathedral', 'cetatuia-park'];

export default function NearbyPlaces({ locale, directory = false }: { locale: Locale; directory?: boolean }) {
  const copy = nearbyLabels[locale];
  const entries = directory ? places : places.filter(place => featured.includes(place.slug));
  const heading = directory ? <h1>{copy.directory}</h1> : <h2>{copy.nearby}</h2>;

  return (
    <section id="nearby" className="section-padding scroll-mt-12" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-5xl mx-auto">
        {directory && <a className="inline-block mb-6 underline" href={localePath(locale)}>← {copy.home}</a>}
        <div className="text-3xl md:text-5xl font-semibold">{heading}</div>
        <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{copy.intro}</p>
        <ul className="grid gap-3 mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(place => (
            <li key={place.slug}>
              <a
                href={localePath(locale, '/nearby/' + place.slug)}
                className="flex h-full justify-between items-center gap-4 rounded-xl border p-4 font-medium hover:underline focus-visible:outline-2"
                style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}
              >
                <span>{place.copy[locale][0]}<small className="block mt-1 font-normal" style={{ color: 'var(--text-secondary)' }}>{place.address}</small></span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        {!directory && <a href={localePath(locale, '/nearby')} className="inline-block mt-6 font-semibold underline" style={{ color: 'var(--accent)' }}>{copy.all} →</a>}
      </div>
    </section>
  );
}
