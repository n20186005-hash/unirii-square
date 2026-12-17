import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zh', 'en'],
  defaultLocale: 'zh',
  localeCookie: { maxAge: 365 * 24 * 60 * 60 },
  localePrefix: {
    mode: 'as-needed',
  },
  pathnames: {
    '/': '/',
    '/nearby': '/nearby',
    '/nearby/[slug]': '/nearby/[slug]',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
    '/letnapark': {
      zh: '/letnapark',
      en: '/letnapark',
    },
    '/polemokotowskie': {
      zh: '/polemokotowskie',
      en: '/polemokotowskie',
    },
    '/unirii-square': {
      zh: '/unirii-square',
      en: '/unirii-square',
    },
  },
});

export type Locale = (typeof routing.locales)[number];
