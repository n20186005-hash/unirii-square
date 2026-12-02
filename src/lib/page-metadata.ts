import type { Metadata } from 'next';
import type { Locale } from '@/i18n/routing';
import { localePath, siteUrl } from './paths';

export function languageUrls(path: string) {
  const zh = siteUrl + localePath('zh', path);
  const en = siteUrl + localePath('en', path);
  return { zh, en, 'x-default': zh };
}

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const languages = languageUrls(path);
  const canonical = languages[locale];
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: locale === 'en' ? 'Unirii Square' : '联合广场',
      locale: locale === 'en' ? 'en_US' : 'zh_CN',
      type: 'website',
    },
  };
}
