import type { Locale } from '@/i18n/routing';

export const siteUrl = 'https://www.uniriisquare.com';

export function localePath(locale: Locale, path = '/') {
  if (locale === 'zh') return path;
  return path === '/' ? '/en' : '/en' + path;
}
