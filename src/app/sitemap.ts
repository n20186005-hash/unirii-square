import type { MetadataRoute } from 'next';
import { places } from '@/content/nearby-content';
import { languageUrls } from '@/lib/page-metadata';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/nearby', ...places.map(place => '/nearby/' + place.slug)];

  return paths.flatMap(path => {
    const languages = languageUrls(path);
    return routing.locales.map(locale => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
