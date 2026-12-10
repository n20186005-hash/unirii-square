import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getPhoto, getPlace, getVerified, placeMap, places, routeFromSquare } from '@/content/nearby-content';
import { nearbyLabels } from '@/content/nearby-labels';
import { routing } from '@/i18n/routing';
import { pageMetadata } from '@/lib/page-metadata';
import { localePath, siteUrl } from '@/lib/paths';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props['params']) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const place = getPlace(slug);
  if (!place) notFound();
  return { locale, place, path: '/nearby/' + slug };
}

export async function generateMetadata({ params }: Props) {
  const { locale, place, path } = await getPage(params);
  const [name, description] = place.copy[locale];
  const title = locale === 'en' ? name + ' | Cluj-Napoca Visitor Guide' : name + '｜克卢日-纳波卡游览指南';
  const metadata = pageMetadata(locale, path, title, description);
  return { ...metadata, openGraph: { ...metadata.openGraph, images: [siteUrl + getPhoto(place)] } };
}

const heading = 'text-2xl md:text-3xl font-semibold mb-4';
const link = 'underline underline-offset-4 [color:var(--accent)]';

export default async function NearbyDetail({ params }: Props) {
  const { locale, place, path } = await getPage(params);
  setRequestLocale(locale);
  const labels = nearbyLabels[locale];
  const [name, description, approach, lookout, onward, question, answer] = place.copy[locale];
  const photo = getPhoto(place);
  const verified = getVerified(place);
  const checkedDate = verified ? "2026-12-09" : "2026-12-02";
  const map = placeMap(place);
  const kind = labels.kind[place.kind];
  const remote = place.slug === 'mina' || place.slug === 'ethnographic-park';
  const facts = [
    [labels.localName, place.localName],
    [labels.address, place.address + ', Cluj-Napoca'],
    ...(place.operator ? [[labels.operator, place.operator[locale]]] : []),
    [labels.access, kind.note],
  ];
  const faq = verified?.faq[locale] ?? [[question, answer], [labels.where, approach], [labels.nextStop, onward]];
  const directoryUrl = localePath(locale, '/nearby');
  const nearby = places.filter(item => item.slug !== place.slug).sort((a, b) => Number(b.kind === place.kind) - Number(a.kind === place.kind)).slice(0, 3);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name,
    alternateName: place.localName,
    description,
    image: photo,
    url: siteUrl + localePath(locale, path),
    hasMap: map,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Cluj-Napoca', addressCountry: 'RO' },
  };

  return (
    <>
      <Header solid />
      <main className="pt-16">
        <header className="px-5 py-10 sm:px-8 sm:py-16 [background:var(--bg-tertiary)]">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <a className={link + ' text-sm'} href={directoryUrl}>← {labels.nearby}</a>
              <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">{name}</h1>
              <p className="mt-3 [color:var(--text-secondary)]">{place.localName}</p>
              <p className="mt-5 font-medium">{place.address}</p>
              <p className="mt-2 text-sm [color:var(--text-secondary)]">{kind.title}</p>
              <a className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-water-700 px-5 py-2 text-sm font-semibold text-white hover:bg-water-800" href={map}>{labels.map} ↗</a>
            </div>
            <figure>
              <img src={photo} alt={name} className={verified ? "max-h-[30rem] w-full rounded-xl object-contain [background:var(--border-color)]" : "aspect-[4/3] w-full rounded-xl object-cover [background:var(--border-color)]"} referrerPolicy="no-referrer" />
              {verified ? <figcaption className="mt-2 text-sm [color:var(--text-secondary)]">{verified.caption[locale]} · <a className={link} href={verified.photo.source}>{verified.photo.author}</a> · <a className={link} href={verified.photo.licenseUrl}>{verified.photo.license}</a> · {verified.photo.date} · {locale === 'en' ? 'Original photograph; no edits.' : '原始照片，未编辑。'}</figcaption> : (
              <figcaption className="mt-2 text-sm [color:var(--text-secondary)]">{labels.photo} · <a className={link} href="https://commons.wikimedia.org/wiki/File:Central_Park_Cluj-Napoca.jpg">Marius Benta</a> · <a className={link} href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · {locale === 'en' ? 'Photographed in 2007; original Flickr photograph, displayed without edits.' : '摄于 2007 年；Flickr 原始照片，未编辑。'}</figcaption>
              )}
            </figure>
          </div>
        </header>

        <article className="mx-auto max-w-3xl space-y-12 px-5 py-11 sm:px-8 sm:py-16">
          <section>
            <h2 className={heading}>{labels.about}</h2>
            <p className="leading-relaxed">{description}</p>
            {place.operator && <p className="mt-3 text-sm [color:var(--text-secondary)]">{labels.operator} · {place.operator[locale]}</p>}
          </section>
          <section>
            <h2 className={heading}>{labels.facts}</h2>
            <dl className="divide-y [border-color:var(--border-color)]">
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-medium">{label}</dt><dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a href={place.source} className={link + ' mt-4 inline-block'}>{labels.source} · Visit Cluj ↗</a>
            {verified && 'sourceExtra' in verified && <a className={link + ' mt-3 block'} href={verified.sourceExtra}>{verified.sourceExtraLabel} ↗</a>}
            <p className="mt-3 text-sm [color:var(--text-secondary)]">{locale === 'en' ? 'Sources checked: ' : '资料核对：'}<time dateTime={checkedDate}>{checkedDate}</time>{locale === 'en' ? ' · Unirii Square editorial team. Check the venue’s current notice before visiting.' : ' · 联合广场编辑团队。到访前请以场馆最新公告为准。'}</p>
          </section>
          <section>
            <h2 className={heading}>{labels.route}</h2>
            <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
              <li>{approach}</li>
              <li><strong>{labels.look}</strong> · {lookout}</li>
              <li><strong>{labels.onward}</strong> · {onward}</li>
            </ol>
            <a className={link + ' mt-4 inline-block'} href={routeFromSquare(place, remote ? 'transit' : 'walking')}>{remote ? labels.directions : labels.walk} ↗</a>
          </section>
          <section>
            <h2 className={heading}>{labels.questions}</h2>
            <div className="space-y-5">
              {faq.map(([q, a]) => (
                <div key={q}>
                  <h3 className="text-lg font-semibold">{q}</h3>
                  <p className="mt-1 leading-relaxed [color:var(--text-secondary)]">{a}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className={heading}>{labels.nearby}</h2>
            <ul className="space-y-3">
              {nearby.map(item => <li key={item.slug}><a className={link} href={localePath(locale, '/nearby/' + item.slug)}>{item.copy[locale][0]}</a></li>)}
              <li><a className={link} href={directoryUrl}>{labels.all} →</a></li>
            </ul>
          </section>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      </main>
      <Footer />
    </>
  );
}
