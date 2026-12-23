import { articles } from '../data/articles.js'

export const routes = [
  { path: '/', name: 'Index', component: () => import('../views/Index.vue') },
  { path: '/setup', name: 'Setup', component: () => import('../views/Setup.vue'), alias: ['/setup.html', '/download', '/download.html'] },
  { path: '/hardware', name: 'Hardware', component: () => import('../views/Hardware.vue'), alias: '/hardware.html' },
  { path: '/leaflet', name: 'Leaflet', component: () => import('../views/Leaflet.vue') },
  { path: '/faq', name: 'Faq', component: () => import('../views/Faq.vue'), alias: '/faq.html' },
  { path: '/privacy', name: 'Privacy', component: () => import('../views/Privacy.vue'), alias: '/privacy.html' },
  { path: '/mood/privacy', name: 'MoodPrivacy', component: () => import('../views/MoodPrivacy.vue') },
  { path: '/articles', name: 'Articles', component: () => import('../views/Articles.vue'), meta: { language: 'en' } },
  ...articles.map(entry => ({
    path: `/articles/${entry.slug}`,
    name: `Article ${entry.slug}`,
    component: () => import('../views/Article.vue'),
    meta: { article: entry.slug, language: 'en' }
  })),
  {
    path: '/en/private-cloud',
    name: 'LandingCloudEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'cloud', language: 'en', noindex: true }
  },
  {
    path: '/en/raspberry-pi',
    name: 'LandingPiEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'pi', language: 'en', noindex: true }
  },
  {
    path: '/de/private-cloud',
    name: 'LandingCloudDe',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'cloud', language: 'de', noindex: true }
  },
  {
    path: '/de/raspberry-pi',
    name: 'LandingPiDe',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'pi', language: 'de', noindex: true }
  },
  {
    path: '/en/remote-access',
    name: 'LandingAccessEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'access', language: 'en', noindex: true }
  },
  {
    path: '/de/remote-access',
    name: 'LandingAccessDe',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'access', language: 'de', noindex: true }
  },
  {
    path: '/en/bitwarden',
    name: 'LandingBitwardenEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'bitwarden', language: 'en' }
  },
  {
    path: '/en/games',
    name: 'LandingGamesEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'games', language: 'en' }
  },
  {
    path: '/en/actual-budget',
    name: 'LandingActualBudgetEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'actual-budget', language: 'en' }
  },
  {
    path: '/en/nextcloud',
    name: 'LandingNextcloudEn',
    component: () => import('../views/Landing.vue'),
    meta: { variant: 'nextcloud', language: 'en' }
  },
  { path: '/:catchAll(.*)', name: 'NotFound', component: () => import('../views/NotFound.vue') }
]

export function bareRoute (meta) {
  return Boolean(meta && meta.variant && meta.noindex)
}

export function landingVariants () {
  return [...new Set(routes.map(route => route.meta && route.meta.variant).filter(Boolean))]
}

export function servedPaths () {
  return routes
    .filter(route => !route.path.includes(':'))
    .flatMap(route => [route.path].concat(route.alias || []))
}
